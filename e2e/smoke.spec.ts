import { expect, test, type Page } from "@playwright/test";

// Fails the test on uncaught errors in the page and on content wider than the screen.
async function openPage(page: Page, path: string) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const response = await page.goto(path);
  expect(response?.status(), `${path} status`).toBeLessThan(400);
  await page.waitForLoadState("networkidle");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow, `${path} is wider than the screen`).toBeLessThanOrEqual(1);
  expect(errors, `${path} page errors`).toEqual([]);
}

// The first link on a page whose address starts with prefix.
async function firstHref(page: Page, prefix: string): Promise<string> {
  const href = await page.locator(`main a[href^="${prefix}"]`).first().getAttribute("href");
  expect(href, `a link starting with ${prefix}`).toBeTruthy();
  return href ?? "";
}

async function expectInViewport(page: Page, locator: ReturnType<Page["locator"]>, what: string) {
  await expect(locator).toBeVisible();
  const viewport = page.viewportSize();
  // Polled: sheets slide in, so they are briefly below the screen edge.
  await expect
    .poll(async () => {
      const box = await locator.boundingBox();
      return Boolean(box && viewport && box.y >= 0 && box.y + box.height <= viewport.height + 1);
    }, { message: `${what} is on screen` })
    .toBe(true);
}

const STATIC_PAGES = ["/", "/course", "/course/level-check", "/news", "/news?topic=voa", "/stories", "/placement", "/privacy", "/about", "/offline"];

for (const path of STATIC_PAGES) {
  test(`page ${path} loads`, async ({ page }) => {
    await openPage(page, path);
    await expect(page.locator("h1, h2").first()).toBeVisible();
  });
}

test("a news story loads with its player fixed on screen", async ({ page }) => {
  await openPage(page, "/news?topic=voa");
  const story = await firstHref(page, "/news/voa-");
  await openPage(page, story);
  await page.mouse.wheel(0, 1500);
  // Regression: a transform left by a page animation once pinned this player to the end of the page.
  await expectInViewport(page, page.getByRole("slider", { name: "Position" }), "news player");
});

test("the phone's More tab reaches every sidebar page", async ({ page, isMobile }) => {
  test.skip(!isMobile, "the tab bar is only on phones");
  await openPage(page, "/stories");
  const tabs = page.getByRole("navigation", { name: "Main" });
  for (const name of ["Home", "Course", "Speak", "Words"]) await expect(tabs.getByRole("link", { name, exact: true })).toBeVisible();
  await tabs.getByRole("button", { name: "More" }).click();
  const sheet = page.getByRole("dialog", { name: "More" });
  for (const name of ["Daily stories", "Daily read", "Songs", "Grammar", "Review", "My words", "Search phrases", "Favorites", "Offline lessons", "Account", "About", "Privacy"]) {
    await expect(sheet.getByRole("link", { name })).toBeVisible();
  }
  await sheet.getByRole("link", { name: "Favorites" }).click();
  await expect(page).toHaveURL(/\/favorites$/);
  await expect(sheet).toBeHidden();
});

test("news stories, stories and articles have a favorite button", async ({ page }) => {
  await openPage(page, "/news?topic=voa");
  const news = await firstHref(page, "/news/voa-");
  await openPage(page, "/news");
  const article = await firstHref(page, "/news/article/tc-");
  for (const path of [news, article, "/stories/story-00049"]) {
    await openPage(page, path);
    await expect(page.getByRole("button", { name: "Add to favorites" })).toBeVisible();
  }
});

test("news opens on the latest articles, and old article links still work", async ({ page }) => {
  await openPage(page, "/news");
  await expect(page.getByRole("link", { name: "Latest" })).toHaveAttribute("aria-current", "page");
  const article = await firstHref(page, "/news/article/tc-");
  await openPage(page, article.replace("/news/article/", "/news/ai-tech/"));
  await expect(page).toHaveURL(new RegExp(`${article}$`));
  // AI & Tech used to have its own page; it is a topic like the others now.
  await openPage(page, "/news/ai-tech");
  await expect(page.getByRole("navigation", { name: "News topics" }).getByRole("link", { name: "AI & Tech" })).toHaveAttribute("aria-current", "page");
});

test("news can hide articles above a level, across topics", async ({ page }) => {
  await openPage(page, "/news");
  const levels = page.getByRole("navigation", { name: "Article level" });
  await levels.getByRole("link", { name: /^Up to B2/ }).click();
  await expect(page).toHaveURL(/level=B2/);
  await expect(levels.getByRole("link", { name: /^Up to B2/ })).toHaveAttribute("aria-current", "page");
  const labels = await page.locator('a[href^="/news/article/"] p:first-child').allTextContents();
  for (const label of labels) expect(label).toMatch(/≈(A1|A2|B1|B2)\b/);
  await page.getByRole("navigation", { name: "News topics" }).getByRole("link", { name: "Health" }).click();
  await expect(page).toHaveURL(/topic=Health&level=B2/);
});

test("the transcript scrolls freely until Current brings it back", async ({ page }) => {
  await openPage(page, "/news?topic=voa");
  await openPage(page, (await firstHref(page, "/news/voa-")).replace("/news/", "/watch/"));
  await page.getByRole("button", { name: "Next sentence" }).click();
  const transcript = page.getByTestId("transcript");
  const current = transcript.locator('[aria-current="true"]');
  await expect(current).toBeVisible();
  await transcript.hover();
  // Regression: small scrolls with the sentence still on screen used to pull the list straight back.
  const positions: number[] = [];
  for (let i = 0; i < 6; i++) {
    await page.mouse.wheel(0, 60);
    await page.waitForTimeout(150);
    positions.push(await transcript.evaluate((el) => el.scrollTop));
  }
  expect(positions).toEqual([...positions].sort((a, b) => a - b));
  expect(positions[5]).toBeGreaterThan(positions[0]);
  await page.waitForTimeout(1000);
  expect(await transcript.evaluate((el) => el.scrollTop)).toBeGreaterThanOrEqual(positions[5]);
  await page.mouse.wheel(0, 5000);
  await page.getByRole("button", { name: "Back to current sentence" }).click();
  await expect(page.getByRole("button", { name: "Back to current sentence" })).toBeHidden();
  await expect(current).toBeInViewport();
});

test("listen first keeps the hidden-text note small on phones", async ({ page, isMobile }) => {
  test.skip(!isMobile, "the note is only on phones");
  await openPage(page, "/watch/ovl9kM46r10?listen=1");
  const note = page.getByText("Listen first. The text is hidden.");
  await expect(note).toBeVisible();
  const box = await note.locator("..").boundingBox();
  expect(box?.height ?? 999).toBeLessThan(50);
});

test("search finds a phrase and opens the lesson", async ({ page }) => {
  await openPage(page, "/search?q=look%20forward%20to");
  const lesson = await firstHref(page, "/watch/");
  await openPage(page, lesson);
  // Search results open the lesson at the sentence that has the phrase.
  await expect(page.getByText(/look forward to/i).first()).toBeVisible();
});

test("a story is remembered as read and suggests the next one", async ({ page }) => {
  await openPage(page, "/stories/story-00049");
  await expect(page.getByRole("heading", { name: "At the pharmacy" })).toBeVisible();
  await expectInViewport(page, page.getByRole("button", { name: "Listen" }), "story player");
  await page.getByRole("heading", { name: "Up next" }).scrollIntoViewIfNeeded();
  await expect.poll(() => page.evaluate(() => localStorage.getItem("stories-read"))).toContain("story-00049");

  await openPage(page, "/stories");
  await expect(page.getByText(/^1 of \d+ read$/)).toBeVisible();
  await expect(page.locator("main ul a").last()).toHaveAttribute("href", "/stories/story-00049");
});

test("shadowing can play straight through and pause when the learner wants", async ({ page }) => {
  await openPage(page, "/watch/ovl9kM46r10?mode=shadow");
  await page.getByText("Play through").click();
  // Sentence 1 is under two seconds; without play through the video would stop at its end.
  await expect(page.getByText(/^Sentence [3-9]\/\d+/).first()).toBeVisible({ timeout: 30_000 });
  await page.getByRole("button", { name: "Pause to shadow" }).click();
  await expect(page.getByRole("button", { name: "Play", exact: true }).last()).toBeVisible();
  // The choice is remembered for the next lesson.
  await page.reload();
  await expect(page.getByRole("switch", { name: /Play through/ })).toBeChecked();
});

test("quick answers ask a question out loud and time the answer", async ({ page }) => {
  await openPage(page, "/speak");
  // Situations with the AI come first, then the topics, on one page.
  await expect(page.getByRole("heading", { name: "Situations" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Ordering coffee" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Topics" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Questions · chat$/ })).toHaveCount(12);
  await page.getByRole("link", { name: /^Travel/ }).click();
  await page.getByRole("dialog", { name: "Travel" }).getByRole("button", { name: /^Quick questions/ }).click();
  const screen = page.getByRole("dialog", { name: "Quick answers" });
  await expect(screen.getByText("Travel · 1 of 8")).toBeVisible();
  await screen.getByRole("button", { name: "Ask me" }).click();
  // The question is heard, not read, unless the learner asks to see it.
  await screen.getByRole("button", { name: "Show the question" }).click();
  // Headless browsers may never finish speaking, so the learner can start answering before the question ends.
  const answerNow = screen.getByRole("button", { name: "Answer now" });
  const finished = screen.getByRole("button", { name: "I've finished" });
  await expect(answerNow.or(finished)).toBeVisible();
  if (await answerNow.isVisible()) await answerNow.click();
  await finished.click();
  await expect(screen.getByText("A model answer")).toBeVisible();
  await screen.getByRole("button", { name: "I got stuck" }).click();
  await expect(screen.getByText("Travel · 2 of 9")).toBeVisible();
});

test("quick answers can be typed instead of said", async ({ page }) => {
  await page.route("**/api/speak/feedback", (route) =>
    route.fulfill({
      json: {
        transcript: "I has a brother",
        feedback: {
          meaning: "You wanted to say that you have a brother.",
          answersQuestion: true,
          fixed: "I have a brother",
          corrected: "I have a brother.",
          mistakes: [{ kind: "grammar", said: "has", better: "have", why: "Use have with I." }],
          stress: ["I have a brother."],
          sayUrl: null,
        },
      },
    }),
  );
  await openPage(page, "/speak");
  await page.getByRole("link", { name: /^Family/ }).click();
  await page.getByRole("dialog", { name: "Family & Friends" }).getByRole("button", { name: /^Quick questions/ }).click();
  const screen = page.getByRole("dialog", { name: "Quick answers" });
  await screen.getByRole("button", { name: "Type", exact: true }).click();
  await screen.getByRole("button", { name: "Ask me" }).click();
  const typeNow = screen.getByRole("button", { name: "Type my answer now" });
  const box = screen.getByLabel("Your answer");
  await expect(typeNow.or(box)).toBeVisible();
  if (await typeNow.isVisible()) await typeNow.click();
  await box.fill("I has a brother");
  await screen.getByRole("button", { name: "Check my answer" }).click();
  await expect(screen.getByText("You wrote")).toBeVisible();
  await expect(screen.getByLabel("Your answer, corrected")).toHaveText(/I has have a brother/);
  await expect(screen.getByText("Use have with I.")).toBeVisible();
});

test("a conversation with the AI goes on, shows mistakes, steps back and ends with a recap", async ({ page }) => {
  const line = (text: string) => ({ text, sig: "x", sayUrl: null });
  await page.route("**/api/speak/talk", async (route) => {
    const body = route.request().postData() ?? "";
    if (body.includes('"action":"start"')) return route.fulfill({ json: { line: line("What can I get for you today?") } });
    if (body.includes('"action":"help"')) return route.fulfill({ json: { help: { simpler: "What do you want?", ideas: ["I'd like a tea, please."] } } });
    if (body.includes('"action":"recap"')) return route.fulfill({ json: { habits: [{ rule: "Articles", tip: "Say a or an.", example: "I want a coffee.", count: 2 }] } });
    return route.fulfill({ json: { said: "I want coffee", line: line("Sure! What size would you like?"), isOver: false } });
  });
  await page.route("**/api/speak/feedback", (route) =>
    route.fulfill({
      json: {
        transcript: "I want coffee",
        feedback: {
          meaning: "You wanted to say that you want a coffee.",
          answersQuestion: true,
          fixed: "I want a coffee",
          corrected: "I'd like a coffee, please.",
          mistakes: [
            { kind: "grammar", said: "coffee", better: "a coffee", why: "Use a with one cup." },
            { kind: "word choice", said: "I want", better: "I'd like", why: "It's more polite." },
          ],
          stress: ["I'd like a coffee, please."],
          sayUrl: null,
        },
      },
    }),
  );
  await openPage(page, "/speak");
  await page.getByRole("link", { name: "Ordering coffee" }).click();
  const screen = page.getByRole("dialog", { name: "Talk with Emma" });
  await screen.getByRole("button", { name: "Type", exact: true }).click();
  await screen.getByRole("button", { name: "Start talking" }).click();
  await screen.getByRole("button", { name: /how the words$/ }).click();
  await expect(screen.getByText("What can I get for you today?")).toBeVisible();
  await screen.getByRole("button", { name: "Help me" }).click();
  await expect(screen.getByText("I'd like a tea, please.")).toBeVisible();
  await screen.getByLabel("Your answer").fill("I want coffee");
  await screen.getByRole("button", { name: "Send" }).click();
  await screen.getByRole("button", { name: "2 mistakes · see the correction" }).click();
  await expect(screen.getByText("Use a with one cup.")).toBeVisible();
  await screen.getByRole("button", { name: "Try it again" }).click();
  await expect(screen.getByRole("button", { name: "Say it again" })).toBeVisible();
  await screen.getByRole("button", { name: "Back", exact: true }).click();
  await expect(screen.getByText("I want coffee")).toHaveCount(0);
  await screen.getByLabel("Your answer").fill("I want coffee");
  await screen.getByRole("button", { name: "Send" }).click();
  await screen.getByRole("button", { name: "Finish" }).click();
  await expect(screen.getByText("1 answer", { exact: true })).toBeVisible();
  await expect(screen.getByText("Keeps coming back")).toBeVisible();
  await expect(screen.getByText("Say these again")).toBeVisible();
});

test("the Small talk course opens from Course and a day goes through its parts", async ({ page }) => {
  await page.route("**/api/speak/talk", (route) => route.fulfill({ json: { line: { text: "Hi! How's your day going?", sig: "x", sayUrl: null } } }));
  await openPage(page, "/course");
  await page.getByRole("link", { name: /Small talk course/ }).click();
  await expect(page).toHaveURL(/\/course\/small-talk$/);
  await expect(page.getByRole("link", { name: /In the lift/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Time to go/ })).toBeVisible();
  await page.getByRole("link", { name: /In the lift/ }).click();
  await expect(page.getByRole("heading", { name: "In the lift" })).toBeVisible();
  await expect(page.getByText("Answer, then ask back").first()).toBeVisible();

  await page.getByRole("button", { name: /^Listen\s*The conversation/ }).click();
  const listen = page.getByRole("dialog", { name: "Listen" });
  await expect(listen.getByText("Morning, Lucia! How are you doing?")).toHaveCount(0);
  await listen.getByRole("button", { name: "Show the text" }).click();
  await expect(listen.getByText("Morning, Lucia! How are you doing?")).toBeVisible();
  await listen.getByRole("button", { name: "Close" }).click();

  await page.getByRole("button", { name: /^Phrases/ }).click();
  const phrases = page.getByRole("dialog", { name: "Phrases" });
  await expect(phrases.getByText("How are you doing?", { exact: true })).toBeVisible();
  await expect(phrases.getByText("How to use it")).toBeVisible();
  await expect(phrases.getByText("When to use it")).toBeVisible();
  await expect(phrases.getByRole("button", { name: "Save to Review" })).toBeVisible();
  await phrases.getByRole("button", { name: "Next" }).click();
  await expect(phrases.getByText("Pretty good, thanks.", { exact: true })).toBeVisible();
  await phrases.getByRole("button", { name: "Close" }).click();

  await page.getByRole("button", { name: /^Check what you heard/ }).click();
  await expect(page.getByRole("dialog", { name: "Check what you heard" }).getByText("Who is coming to visit Linda?")).toBeVisible();
  await page.getByRole("dialog", { name: "Check what you heard" }).getByRole("button", { name: "Close" }).click();

  await page.getByRole("button", { name: /^Talk with Emma/ }).click();
  await expect(page.getByRole("dialog", { name: "Talk with Emma" }).getByText(/Today's skill: Answer in a few words/)).toBeVisible();
});

test("a small talk ends with how the learner kept it going", async ({ page }) => {
  const line = (text: string) => ({ text, sig: "x", sayUrl: null });
  const skill = (name: string, isGood: boolean) => ({ skill: name, isGood, note: `Note on ${name}.`, tip: `Tip for ${name}.` });
  await page.route("**/api/speak/talk", async (route) => {
    const body = route.request().postData() ?? "";
    if (body.includes('"action":"start"')) return route.fulfill({ json: { line: line("Morning! How was your weekend?") } });
    if (body.includes('"action":"skills"')) {
      return route.fulfill({ json: { skills: [skill("Reacting", true), skill("Saying more", false), skill("Asking back", false)] } });
    }
    return route.fulfill({ json: { said: "Good", line: line("Oh nice! What did you get up to?"), isOver: false } });
  });
  await page.route("**/api/speak/feedback", (route) =>
    route.fulfill({
      json: {
        transcript: "Good",
        feedback: { meaning: "Your weekend was good.", answersQuestion: true, fixed: "Good", corrected: "It was good.", mistakes: [], stress: ["It was good."], sayUrl: null },
      },
    }),
  );
  await openPage(page, "/speak");
  await expect(page.getByRole("heading", { name: "Small talk" })).toBeVisible();
  await page.getByRole("link", { name: "Monday morning at work" }).click();
  const screen = page.getByRole("dialog", { name: "Talk with Emma" });
  await screen.getByRole("button", { name: "Type", exact: true }).click();
  await screen.getByRole("button", { name: "Start talking" }).click();
  await screen.getByLabel("Your answer").fill("Good");
  await screen.getByRole("button", { name: "Send" }).click();
  await screen.getByRole("button", { name: "Finish" }).click();
  await expect(screen.getByRole("heading", { name: "How you kept it going" })).toBeVisible();
  await expect(screen.getByText("Tip for Asking back.")).toBeVisible();
});

test("a conversation is kept, continued where it stopped and looked back at", async ({ page, request }) => {
  const line = (text: string) => ({ text, sig: "x", sayUrl: null });
  const feedback = {
    meaning: "You wanted to order a coffee.",
    answersQuestion: true,
    fixed: "I want a coffee",
    corrected: "I'd like a coffee, please.",
    mistakes: [{ kind: "grammar", said: "coffee", better: "a coffee", why: "Use a with one cup." }],
    stress: ["I'd like a coffee, please."],
    sayUrl: null,
  };
  interface Body {
    id: string;
    line: { text: string; sig: string };
    turns: { ai: { text: string; sig: string }; said: string; isTyped: boolean; feedback: object | null }[];
    isDone: boolean;
  }
  // The server's side, kept here.
  const kept: Body[] = [];
  let lastBody = "";
  await page.route("**/api/speak/talks*", async (route) => {
    if (route.request().method() === "POST") {
      lastBody = route.request().postData() ?? "";
      const body = JSON.parse(lastBody) as Body;
      const at = kept.findIndex((item) => item.id === body.id);
      if (at < 0) kept.unshift(body);
      else kept[at] = body;
      return route.fulfill({ json: { ok: true } });
    }
    const id = new URL(route.request().url()).searchParams.get("id");
    if (!id) {
      return route.fulfill({
        json: { talks: kept.map((item) => ({ id: item.id, answers: item.turns.length, mistakes: 1, isDone: item.isDone, createdAt: "2026-12-01T10:00:00Z" })) },
      });
    }
    const talk = kept.find((item) => item.id === id);
    if (!talk) return route.fulfill({ status: 404, json: {} });
    const turns = talk.turns.map((turn) => ({ ...turn, ai: { ...turn.ai, sayUrl: null }, feedback: turn.feedback && { ...turn.feedback, stress: feedback.stress } }));
    return route.fulfill({ json: { talk: { id, line: { ...talk.line, sayUrl: null }, turns, isDone: talk.isDone, canContinue: !talk.isDone } } });
  });
  let sentTurns = 0;
  await page.route("**/api/speak/talk", async (route) => {
    const body = route.request().postData() ?? "";
    if (body.includes('"action":"start"')) return route.fulfill({ json: { line: line("What can I get for you today?") } });
    sentTurns = body.split('"said"').length - 1;
    const text = /"text":"(I want[^"]*)"/.exec(body)?.[1] ?? "I want coffee";
    return route.fulfill({ json: { said: text, line: line(sentTurns === 0 ? "Sure! What size would you like?" : "Anything else?"), isOver: false } });
  });
  await page.route("**/api/speak/feedback", (route) => route.fulfill({ json: { transcript: "I want coffee", feedback } }));

  await openPage(page, "/speak");
  await page.getByRole("link", { name: "Ordering coffee" }).click();
  const screen = page.getByRole("dialog", { name: "Talk with Emma" });
  await screen.getByRole("button", { name: "Type", exact: true }).click();
  await expect(screen.getByText("Past conversations")).toHaveCount(0);
  await screen.getByRole("button", { name: "Start talking" }).click();
  await screen.getByLabel("Your answer").fill("I want coffee");
  await screen.getByRole("button", { name: "Send" }).click();
  await expect(screen.getByRole("button", { name: "1 mistake · see the correction" })).toBeVisible();
  await expect.poll(() => kept[0]?.turns[0]?.feedback ?? null).not.toBeNull();
  await screen.getByRole("button", { name: "Close" }).click();

  // What the browser sends is what the server takes: it only misses a signed-in learner.
  expect((await request.post("/api/speak/talks", { data: lastBody, headers: { "Content-Type": "application/json" } })).status()).toBe(401);

  await page.getByRole("link", { name: "Ordering coffee" }).click();
  await expect(screen.getByText("Not finished")).toBeVisible();
  await screen.getByRole("button", { name: "Continue · 1 of 8 answers" }).click();
  await expect(screen.getByText("I want coffee", { exact: true })).toBeVisible();
  await expect(screen.getByText("Sure! What size would you like?")).toBeVisible();
  await screen.getByLabel("Your answer").fill("I want a large one");
  await screen.getByRole("button", { name: "Send" }).click();
  await expect(screen.getByText("I want a large one")).toBeVisible();
  expect(sentTurns).toBe(1);
  await expect.poll(() => kept.map((item) => item.turns.length)).toEqual([2]);
  await screen.getByRole("button", { name: "Finish" }).click();
  await expect.poll(() => kept[0].isDone).toBe(true);
  await screen.getByRole("button", { name: "Back", exact: true }).click();

  await page.getByRole("link", { name: "Ordering coffee" }).click();
  await expect(screen.getByRole("button", { name: "Start talking" })).toBeVisible();
  await screen.getByRole("button", { name: /2 answers/ }).click();
  await screen.getByRole("button", { name: "1 mistake · see the correction" }).first().click();
  await expect(screen.getByText("Use a with one cup.")).toBeVisible();
  await expect(screen.getByRole("button", { name: "Continue" })).toHaveCount(0);
  await screen.getByRole("button", { name: "Back", exact: true }).click();
  await screen.getByRole("button", { name: "Start talking" }).click();
  await expect(screen.getByText("I want coffee", { exact: true })).toHaveCount(0);
});

test("quick questions are kept, continued and looked back at, and a topic opens a chat", async ({ page, request }) => {
  await page.route("**/api/speak/feedback", (route) =>
    route.fulfill({
      json: {
        transcript: "I has a brother",
        feedback: {
          meaning: "You wanted to say that you have a brother.",
          answersQuestion: true,
          fixed: "I have a brother",
          corrected: "I have a brother.",
          mistakes: [{ kind: "grammar", said: "has", better: "have", why: "Use have with I." }],
          stress: ["I have a brother."],
          sayUrl: null,
        },
      },
    }),
  );
  interface Body {
    id: string;
    state: { queue: number[]; position: number; answered: number; stuck: number[] };
    entries: { index: number; question: string; said: string; isTyped: boolean; isStuck: boolean; feedback: object | null }[];
    isDone: boolean;
  }
  const kept: Body[] = [];
  let lastBody = "";
  await page.route("**/api/speak/quick-sessions*", async (route) => {
    if (route.request().method() === "POST") {
      lastBody = route.request().postData() ?? "";
      const body = JSON.parse(lastBody) as Body;
      const at = kept.findIndex((item) => item.id === body.id);
      if (at < 0) kept.unshift(body);
      else kept[at] = body;
      return route.fulfill({ json: { ok: true } });
    }
    const id = new URL(route.request().url()).searchParams.get("id");
    if (!id) {
      const sessions = kept.map((item) => ({ id: item.id, answered: item.state.answered, stuck: item.state.stuck.length, isDone: item.isDone, createdAt: "2026-12-01T10:00:00Z" }));
      return route.fulfill({ json: { sessions } });
    }
    const session = kept.find((item) => item.id === id);
    if (!session) return route.fulfill({ status: 404, json: {} });
    const entries = session.entries.map((entry) => ({ ...entry, feedback: entry.feedback && { ...entry.feedback, stress: ["I have a brother."] } }));
    return route.fulfill({ json: { session: { id, ...session.state, entries, isDone: session.isDone, canContinue: !session.isDone } } });
  });
  await page.route("**/api/speak/talks*", (route) => route.fulfill({ json: { talks: [] } }));

  await openPage(page, "/speak");
  await page.getByRole("link", { name: /^Family/ }).click();
  const menu = page.getByRole("dialog", { name: "Family & Friends" });
  await expect(menu.getByText("Past quick questions")).toHaveCount(0);
  await menu.getByRole("button", { name: /^Quick questions/ }).click();
  const screen = page.getByRole("dialog", { name: "Quick answers" });
  await screen.getByRole("button", { name: "Type", exact: true }).click();
  await screen.getByRole("button", { name: "Ask me" }).click();
  const typeNow = screen.getByRole("button", { name: "Type my answer now" });
  const box = screen.getByLabel("Your answer");
  await expect(typeNow.or(box)).toBeVisible();
  if (await typeNow.isVisible()) await typeNow.click();
  await box.fill("I has a brother");
  await screen.getByRole("button", { name: "Check my answer" }).click();
  await expect(screen.getByText("Use have with I.")).toBeVisible();
  await screen.getByRole("button", { name: "I answered" }).click();
  await expect.poll(() => kept[0]?.entries.length ?? 0).toBe(1);
  await screen.getByRole("button", { name: "Close" }).click();

  // What the browser sends is what the server takes: it only misses a signed-in learner.
  expect((await request.post("/api/speak/quick-sessions", { data: lastBody, headers: { "Content-Type": "application/json" } })).status()).toBe(401);

  await expect(menu.getByText("Not finished")).toBeVisible();
  await menu.getByRole("button", { name: "Continue the quick questions" }).click();
  await expect(screen.getByText(/^Family & Friends · 2 of 8$/)).toBeVisible();
  await screen.getByRole("button", { name: "Close" }).click();

  await menu.getByRole("button", { name: /1 answered/ }).click();
  const past = page.getByRole("dialog", { name: "Family & Friends" });
  await expect(past.getByText("I has a brother")).toBeVisible();
  await past.getByRole("button", { name: "1 mistake · see the correction" }).click();
  await expect(past.getByText("Use have with I.")).toBeVisible();
  await expect(past.getByText("A model answer:")).toBeVisible();
  await past.getByRole("button", { name: "Back", exact: true }).click();

  await menu.getByRole("button", { name: /^Chat with Emma/ }).click();
  const chat = page.getByRole("dialog", { name: "Talk with Emma" });
  await expect(chat.locator("p", { hasText: "Family & Friends" })).toBeVisible();
  await expect(chat.getByRole("button", { name: "Start talking" })).toBeVisible();
  await chat.getByRole("button", { name: "Close" }).click();
  await expect(menu.getByRole("button", { name: /^Chat with Emma/ })).toBeVisible();
});

test("speaking situations and topics have their own pages, and the back button steps out of them", async ({ page }) => {
  await page.route("**/api/speak/**", (route) => route.fulfill({ status: 401, json: { error: "Sign in" } }));
  await openPage(page, "/speak");
  await page.getByRole("link", { name: "Ordering coffee" }).click();
  await expect(page).toHaveURL(/\/speak\/talk\/cafe$/);
  await expect(page.getByRole("dialog", { name: "Talk with Emma" })).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/\/speak$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);

  await page.getByRole("link", { name: /^Travel/ }).click();
  await expect(page).toHaveURL(/\/speak\/topics\/travel$/);
  const menu = page.getByRole("dialog", { name: "Travel" });
  await menu.getByRole("button", { name: /^Quick questions/ }).click();
  await expect(page).toHaveURL(/\/speak\/topics\/travel\?step=quick$/);
  await expect(page.getByRole("dialog", { name: "Quick answers" })).toBeVisible();
  await page.goBack();
  await menu.getByRole("button", { name: /^Chat with Emma/ }).click();
  await expect(page).toHaveURL(/\?step=chat$/);
  await page.getByRole("dialog", { name: "Talk with Emma" }).getByRole("button", { name: "Close" }).click();
  await expect(page).toHaveURL(/\/speak\/topics\/travel$/);
  await menu.getByRole("button", { name: "Close" }).click();
  await expect(page).toHaveURL(/\/speak$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);

  // Opened straight from a link, closing stays in the app.
  await openPage(page, "/speak/topics/travel?step=quick");
  await page.getByRole("dialog", { name: "Quick answers" }).getByRole("button", { name: "Close" }).click();
  await expect(page).toHaveURL(/\/speak\/topics\/travel$/);
  await page.getByRole("dialog", { name: "Travel" }).getByRole("button", { name: "Close" }).click();
  await expect(page).toHaveURL(/\/speak$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);

  // The old Topics tab leads to the topics on the Speaking page.
  await page.goto("/speak/topics");
  await expect(page).toHaveURL(/\/speak#topics$/);
});

test("a lesson step opened from a link closes back to its lesson", async ({ page }) => {
  await openPage(page, "/words/day/1?step=learn");
  const learn = page.getByRole("dialog", { name: "Learn" });
  await expect(learn).toBeVisible();
  await learn.getByRole("button", { name: "Close" }).click();
  await expect(learn).toHaveCount(0);
  await expect(page).toHaveURL(/\/words\/day\/1$/);
});

test("a phrase notification opens the phrase's own card", async ({ page }) => {
  await openPage(page, `/words/at-a-cafe?step=learn&phrase=${encodeURIComponent("I'd like a latte")}`);
  const learn = page.getByRole("dialog", { name: "Learn the phrases" });
  await expect(learn.getByText("I'd like a latte", { exact: true })).toBeVisible();
  // The phrase is taken off the URL, so Learn opened again starts at the first card.
  await expect(page).toHaveURL(/\/words\/at-a-cafe\?step=learn$/);
});

test("the vocabulary path teaches a day's words, then checks them by ear and in writing", async ({ page }) => {
  // About 45 clicks across two pages: ~18s on an idle machine, but past the 60s budget when the machine is
  // busy (a full parallel run, a build next to it), which is what made it fail now and then.
  test.slow();
  await openPage(page, "/words");
  await page.getByRole("region", { name: "Today" }).getByRole("link", { name: "Start" }).click();
  await expect(page).toHaveURL(/\/words\/day\/1$/);
  const parts = page.getByRole("region", { name: "Lesson parts" });
  await expect(parts.getByText("0/2")).toBeVisible();
  await parts.getByRole("button", { name: /^Learn/ }).click();
  const learn = page.getByRole("dialog", { name: "Learn" });
  await expect(learn.getByRole("button", { name: "get up", exact: true })).toBeVisible();
  for (let i = 0; i < 4; i++) await learn.getByRole("button", { name: "Next" }).click();
  // Four words, then a check of them.
  await expect(learn.getByText("What do you hear?")).toBeVisible();
  await learn.locator("ul button").first().click();
  await learn.getByRole("button", { name: "Check" }).click();
  await expect(learn.getByText(/Correct!|Not quite/)).toBeVisible();
  // The step is in the URL: the back button closes it and stays on the day.
  await expect(page).toHaveURL(/\/words\/day\/1\?step=learn$/);
  await page.goBack();
  await expect(learn).toHaveCount(0);
  await expect(page).toHaveURL(/\/words\/day\/1$/);

  await parts.getByRole("button", { name: /^Practise/ }).click();
  const practise = page.getByRole("dialog", { name: "Practise" });
  for (let i = 0; i < 12; i++) {
    await practise.locator("ul button").first().click();
    await practise.getByRole("button", { name: "Check" }).click();
    await practise.getByRole("button", { name: "Continue" }).click();
  }
  await practise.getByRole("button", { name: "Show a hint" }).click();
  await practise.getByLabel("Your answer").fill("xyz");
  await practise.getByRole("button", { name: "Check" }).click();
  await expect(practise.getByText("Not quite. You'll see it again.")).toBeVisible();

  await openPage(page, "/words/test/1");
  await page.getByRole("button", { name: "Start the test" }).click();
  await expect(page.getByRole("dialog", { name: "Week 1 test" })).toBeVisible();
});

test("songs: a learner's own lyrics are kept on the device", async ({ page }) => {
  await openPage(page, "/songs/wrong-pill");
  const lyrics = page.getByRole("region", { name: "Lyrics" });
  await lyrics.getByRole("button", { name: "Add lyrics" }).click();
  await lyrics.getByRole("textbox").fill("[Verse]\n[00:05.00]First line\n[00:09.50]Second line");
  await lyrics.getByRole("button", { name: "Save lyrics" }).click();
  await expect(lyrics.getByRole("listitem")).toHaveCount(2);
  await page.reload();
  await expect(lyrics.getByRole("button", { name: "Play: Second line" })).toBeVisible();
});

test("songs: a lesson tells the story, teaches phrases and checks them", async ({ page }) => {
  await openPage(page, "/songs");
  await expect(page.getByRole("region", { name: "One More Lawn" }).getByRole("listitem")).toHaveCount(29);
  await expect(page.getByRole("region", { name: "Songs with a story" }).getByRole("listitem")).toHaveCount(12);
  await openPage(page, "/songs/wrong-pill");
  await expect(page.getByRole("heading", { name: "The story behind it" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Hear this part" })).toHaveCount(4);
  const parts = page.getByRole("region", { name: "Lesson parts" });
  await parts.getByRole("button", { name: /^Phrases/ }).click();
  const deck = page.getByRole("dialog", { name: "Phrases" });
  for (let i = 0; i < 4; i++) await deck.getByRole("button", { name: "Next" }).click();
  await deck.getByRole("button", { name: "Finish" }).click();
  await deck.getByRole("button", { name: "Back to the song" }).click();
  await expect(parts.getByText("1/3")).toBeVisible();
  await parts.getByRole("button", { name: /^Did you understand/ }).click();
  const quiz = page.getByRole("dialog", { name: "Did you understand?" });
  for (const answer of ["He had a headache", "He didn't read the label", "The headache is gone"]) {
    await quiz.getByRole("button", { name: answer }).click();
    await quiz.getByRole("button", { name: "Check" }).click();
    await expect(quiz.getByText("Correct!")).toBeVisible();
    await quiz.getByRole("button", { name: "Continue" }).click();
  }
  await quiz.getByRole("button", { name: "Back to the lesson" }).click();
  await expect(parts.getByText("2/3")).toBeVisible();
  await parts.getByRole("button", { name: /^Talk about it/ }).click();
  await expect(page.getByRole("dialog", { name: "Quick answers" }).getByText("Wrong Pill · 1 of 2")).toBeVisible();
});

test("the course is one video a day, each day opening its lesson", async ({ page }) => {
  await openPage(page, "/course");
  await expect(page.getByText("Days 1–10", { exact: true })).toBeVisible();
  const first = page.getByRole("link", { name: /^Day 1\b/ });
  await expect(first).toHaveAttribute("href", /^\/watch\/[^?]+\?from=course-1$/);
  await expect(page.getByRole("link", { name: /^Day 2\b/ })).toHaveAttribute("href", /^\/watch\/[^?]+\?from=course-2$/);

  // Old day links go straight to the lesson, which leads back to the course and on to the day's read.
  await openPage(page, "/course/1");
  await expect(page).toHaveURL(/\/watch\/[^?]+\?from=course-1$/);
  await expect(page.getByText("Day 1", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Back to the course" })).toHaveAttribute("href", "/course");
  await expect(page.getByRole("link", { name: "Daily read", exact: true }).last()).toHaveAttribute("href", "/read/read-000001");
});

test("a course video ends with ten sentences to shadow", async ({ page, context, baseURL }) => {
  await context.addCookies([{ name: "collection", value: "bob", url: baseURL ?? "http://localhost:3000" }]);
  // A microphone that needs no permission: a plain tone.
  await page.addInitScript(() => {
    navigator.mediaDevices.getUserMedia = async () => {
      const audio = new AudioContext();
      const tone = audio.createOscillator();
      const output = audio.createMediaStreamDestination();
      tone.connect(output);
      tone.start();
      return output.stream;
    };
  });
  await page.goto("/watch/ovl9kM46r10?from=course-1");
  const screen = page.getByRole("dialog", { name: "Shadowing" });
  await expect(async () => {
    await page.getByRole("button", { name: "Shadow 10 sentences" }).first().click();
    await expect(screen).toBeVisible({ timeout: 1000 });
  }).toPass();
  await expect(screen.getByText("1 of 10")).toBeVisible();
  await screen.getByRole("button", { name: "Record yourself" }).click();
  await screen.getByRole("button", { name: "Stop recording" }).click();
  await screen.getByRole("button", { name: "Next sentence" }).click();
  for (let i = 2; i <= 10; i++) {
    await expect(screen.getByText(`${i} of 10`)).toBeVisible();
    await screen.getByRole("button", { name: "Skip" }).click();
  }
  await expect(screen.getByText("1 of 10 recorded")).toBeVisible();
  await screen.getByRole("button", { name: "Record the other 9" }).click();
  await expect(screen.getByText("2 of 10")).toBeVisible();
  await page.goBack();
  await expect(screen).toHaveCount(0);
});

test("a grammar unit tells a story, shows the pattern in real videos and checks it", async ({ page }) => {
  await openPage(page, "/grammar");
  await page.getByRole("link", { name: /Telling a story: the past simple/ }).click();
  await expect(page).toHaveURL(/\/grammar\/past-simple$/);
  await expect(page.getByRole("link", { name: "Getting around in pictures" })).toHaveAttribute("href", "/words/getting-around");
  const steps = page.getByRole("region", { name: "Lesson parts" });

  // The story comes one picture at a time, words hidden until asked for.
  await steps.getByRole("button", { name: /A picture story/ }).click();
  let screen = page.getByRole("dialog", { name: "The story" });
  await expect(screen.getByText(/The story · 1 of \d+/)).toBeVisible();
  await expect(screen.locator(".blur-sm")).toBeVisible();
  await screen.getByRole("button", { name: "Show the words" }).click();
  await expect(screen.locator(".blur-sm")).toHaveCount(0);
  await screen.getByRole("button", { name: "Close" }).click();

  await steps.getByRole("button", { name: /^Notice the pattern/ }).click();
  screen = page.getByRole("dialog", { name: "Notice the pattern" });
  await expect(screen.locator("mark", { hasText: "woke up" }).first()).toBeVisible();
  await screen.getByRole("button", { name: "Got it" }).click();
  await expect(steps.getByRole("button", { name: /^Notice the pattern.*Done/ })).toBeVisible();

  await steps.getByRole("button", { name: /^Hear it in real videos/ }).click();
  screen = page.getByRole("dialog", { name: "In real videos" });
  await screen.getByRole("button", { name: "Hear it in the video" }).click();
  const sheet = page.getByRole("dialog", { name: "From the video", exact: true });
  await expect(sheet).toBeVisible();
  await sheet.getByRole("button", { name: "Close" }).click();
  await screen.getByRole("button", { name: "Close" }).click();

  await steps.getByRole("button", { name: /^Check/ }).click();
  await expect(page.getByText("Listen. Which picture is it?")).toBeVisible();
  await page.getByRole("button", { name: "Picture 1" }).click();
  await expect(page.getByText(/Correct!|Not quite/)).toBeVisible();
});

test("a vocabulary topic is a path of parts that open on a focus screen", async ({ page }) => {
  await openPage(page, "/words");
  await page.getByRole("link", { name: /^At a café 16 phrases/ }).click();
  await expect(page).toHaveURL(/\/words\/at-a-cafe$/);
  const parts = page.getByRole("region", { name: "Lesson parts" });
  for (const name of ["Learn", "Match the picture", "What would you say?", "Build the conversation", "Your turn"]) {
    await expect(parts.getByRole("button", { name })).toBeVisible();
  }
  await expect(page.getByRole("link", { name: /Asking and rules/ })).toHaveAttribute("href", "/grammar/can-could-have-to");

  await parts.getByRole("button", { name: "Start" }).click();
  const learn = page.getByRole("dialog", { name: "Learn the phrases" });
  await expect(learn.getByText("A table for two", { exact: true })).toBeVisible();
  await learn.getByRole("button", { name: "Next" }).click();
  await expect(learn.getByText(/^You say · 2 of 16$/)).toBeVisible();
  await learn.getByRole("button", { name: "Close" }).click();
  await expect(learn).toBeHidden();

  await parts.getByRole("button", { name: /^Match the picture/ }).click();
  const quiz = page.getByRole("dialog", { name: "Match the picture" });
  await expect(quiz.getByRole("button", { name: "Check" })).toBeDisabled();
  await quiz.locator("ul button").first().click();
  await quiz.getByRole("button", { name: "Check" }).click();
  await expect(quiz.getByText(/Correct!|Not quite/)).toBeVisible();
  await quiz.getByRole("button", { name: "Close" }).click();

  await parts.getByRole("button", { name: /^Build the conversation/ }).click();
  await expect(page.getByRole("dialog", { name: "Mai has a coffee" }).getByText("Choose what Mai says next.")).toBeVisible();
});

test("no floating notes button; My notes still opens", async ({ page }) => {
  await openPage(page, "/grammar/past-simple");
  await expect(page.getByRole("button", { name: /^Notes for / })).toHaveCount(0);
  await openPage(page, "/notes");
  await expect(page.getByRole("heading", { name: "My notes" })).toBeVisible();
});

test("a video lesson keeps notes in a tab and a dated journal as a mode, without the floating button", async ({ page, isMobile }) => {
  await openPage(page, "/watch/ovl9kM46r10");
  await expect(page.getByRole("button", { name: /^Notes for / })).toHaveCount(0);
  await page.getByRole("tab", { name: "notes" }).click();
  await expect(page.getByText("Sign in to keep notes for every lesson, on all your devices.")).toBeVisible();
  await expect(page.getByTestId("transcript")).toBeHidden();
  if (isMobile) await page.getByRole("combobox", { name: "Lesson mode" }).selectOption("journal");
  else await page.getByRole("button", { name: "Journal", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Journal" })).toBeVisible();
  await expect(page.getByText("Sign in to keep a dated journal of what you hear in every video.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Play", exact: true }).last()).toBeVisible();
});

test("writing practice gives a topic and words to use, and checks only a real text", async ({ page }) => {
  await openPage(page, "/write");
  await expect(page.getByRole("heading", { name: "Writing" })).toBeVisible();
  await expect(page.getByText("Try to use these words")).toBeVisible();
  const check = page.getByRole("button", { name: "Check my writing" });
  await expect(check).toBeDisabled();
  const topic = await page.locator("h2").first().textContent();
  await page.getByRole("button", { name: "Another topic" }).click();
  await expect(page.locator("h2").first()).not.toHaveText(topic ?? "");
  await page.getByLabel("Your text").fill("Last weekend I stayed home with my family and we cooked dinner together.");
  await expect(check).toBeEnabled();
});

test("sidebar modules collapse and stay collapsed", async ({ page, isMobile }) => {
  test.skip(isMobile, "The sidebar is desktop only");
  await openPage(page, "/stories");
  const sidebar = page.locator("aside");
  await sidebar.getByRole("button", { name: "Me", exact: true }).click();
  await expect(sidebar.getByRole("link", { name: "Review" })).toBeHidden();
  await page.reload();
  await expect(sidebar.getByRole("button", { name: "Me", exact: true })).toHaveAttribute("aria-expanded", "false");
  // The current page's module stays open, even when it was collapsed before.
  await sidebar.getByRole("button", { name: "Me", exact: true }).click();
  await sidebar.getByRole("link", { name: "Review" }).click();
  await expect(page).toHaveURL(/\/review/);
  await expect(sidebar.getByRole("link", { name: "My words" })).toBeVisible();
});

test("tapping a word opens the lookup sheet on screen", async ({ page }) => {
  await openPage(page, "/stories/story-00049");
  await page.getByRole("button", { name: "fever", exact: true }).first().click();
  await expectInViewport(page, page.getByRole("dialog"), "word lookup sheet");
});

test("clips show one whole sentence per screen with a quick check every few cards", async ({ page }) => {
  await openPage(page, "/clips");
  await expect(page.getByText("Tap to start")).toBeVisible();
  const first = page.locator("section[data-index='0'] p.text-2xl");
  await expect(first).toHaveText(/^["']?[A-Z].*[.!?]["']?$/);
  await expect(page.getByText("Quick check").first()).toBeAttached();
});

test("phrase clips play a phrase with its chat and ask which phrase fits", async ({ page }) => {
  await openPage(page, "/clips");
  await page.getByRole("link", { name: "Phrases", exact: true }).click();
  await expect(page).toHaveURL(/\/clips\/phrases$/);
  await expect(page.getByRole("link", { name: "Phrases", exact: true })).toHaveAttribute("aria-current", "page");
  const first = page.locator("section[data-index='0']");
  await expect(first.getByText("Tap to start")).toBeVisible();
  await expect(first.getByText(/^Phrase · /)).toBeVisible();
  await expect(first.locator("audio")).toHaveAttribute("src", /\/phrases\/phrase-\d{3}\.mp3$/);
  await expect(page.getByText("Which phrase fits?").first()).toBeAttached();
});

test("inside a lesson, another course day or speaking topic is one tap away", async ({ page }) => {
  await page.goto("/course");
  await page.getByRole("link", { name: /Day 2/ }).first().click();
  await expect(page).toHaveURL(/from=course-2/);
  await page.getByRole("button", { name: /Day 2, pick another day/ }).click();
  const days = page.getByRole("dialog", { name: "Course days" });
  await days.getByRole("link", { name: "Day 3" }).click();
  await expect(page).toHaveURL(/from=course-3/);
  await page.getByRole("button", { name: /Day 3, pick another day/ }).click();
  await page.getByRole("dialog", { name: "Course days" }).getByRole("listitem").nth(5).getByRole("link").click();
  await expect(page).toHaveURL(/from=course-6/);

  await page.goto("/speak/topics/yourself");
  await page.getByRole("button", { name: /switch to another situation or topic/ }).click();
  const picker = page.getByRole("dialog", { name: "Switch to" });
  await expect(picker.getByRole("button", { name: /Talking About Yourself/ })).toHaveAttribute("aria-current", "page");
  await picker.getByRole("button", { name: /Ordering coffee/ }).click();
  await expect(page).toHaveURL(/\/speak\/talk\/cafe/);
  await expect(page.getByRole("button", { name: /Ordering coffee: switch/ })).toBeVisible();
});

test("a news article keeps its notes beside it on desktop and behind a tab on phones", async ({ page }, testInfo) => {
  await page.goto("/news");
  await page.locator('a[href^="/news/article/"]').first().click();
  await page.waitForURL(/\/news\/article\//);
  const notes = page.getByRole("complementary", { name: "My notes" });
  if (testInfo.project.name === "phone") {
    await expect(notes).toBeHidden();
    await page.getByRole("tab", { name: /My notes/ }).click();
    await expect(page.locator("article div[lang=en]")).toBeHidden();
  }
  await expect(notes.getByText(/Sign in to keep notes/)).toBeVisible();
  await expect(page.getByRole("button", { name: /^Notes for / })).toHaveCount(0);
});

test("pinned pages go to the top of the sidebar and become the first phone tabs", async ({ page }, testInfo) => {
  await page.goto("/");
  if (testInfo.project.name === "phone") {
    const tabs = page.getByRole("navigation", { name: "Main" });
    await tabs.getByRole("button", { name: "More" }).click();
    const sheet = page.getByRole("dialog", { name: "More" });
    await sheet.getByRole("button", { name: "Edit" }).click();
    const editor = page.getByRole("dialog", { name: "Pin your tabs" });
    await editor.getByRole("button", { name: "Daily read" }).click();
    await expect(editor.getByRole("button", { name: "Daily read" })).toHaveAttribute("aria-pressed", "true");
    await editor.getByRole("button", { name: "Close" }).click();
    await expect(tabs.getByRole("link").first()).toHaveText("Read");
    await page.reload();
    await expect(tabs.getByRole("link").first()).toHaveText("Read");
    await expect(tabs.getByRole("link", { name: "Words" })).toHaveCount(0);
  } else {
    const sidebar = page.locator("aside nav");
    await sidebar.getByRole("link", { name: "Daily read" }).hover();
    await sidebar.getByRole("button", { name: "Pin Daily read to the top" }).click();
    await expect(sidebar.getByRole("button", { name: "Pinned" })).toBeVisible();
    await page.reload();
    await expect(sidebar.getByRole("button", { name: "Pinned" })).toBeVisible();
    await sidebar.getByRole("link", { name: "Daily read" }).hover();
    await sidebar.getByRole("button", { name: "Unpin Daily read" }).click();
    await expect(sidebar.getByRole("button", { name: "Pinned" })).toHaveCount(0);
  }
});

test("a daily read can be checked, finished and answered in my notes", async ({ page }) => {
  await page.goto("/read");
  await expect(page.getByRole("navigation", { name: "Reading" }).getByRole("link", { name: "Daily read" })).toHaveAttribute("aria-current", "page");
  const today = page.getByRole("link", { name: /Today.s read · Day 1/ });
  await expect(today).toBeVisible();
  await page.getByRole("navigation", { name: "Topics" }).getByRole("button", { name: "Cooking" }).click();
  await expect(page.getByRole("link", { name: /Fermentation: humanity/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /ship of Theseus/i })).toHaveCount(0);
  // Read in the app's recorded voice, not the device's.
  const recording = page.waitForRequest(/\/read-000001-[^/]+\.mp3/);
  await today.click();
  await page.waitForURL(/\/read\/read-000001$/);
  await recording;
  await expect(page.getByRole("button", { name: /^Notes for / })).toHaveCount(0);
  const check = page.getByRole("region", { name: "Check your understanding" });
  await expect(check.locator("li")).toHaveCount(3);
  for (const item of await check.locator("li").all()) {
    const option = item.getByRole("button").first();
    await expect(async () => {
      await option.click();
      await expect(option).toBeDisabled({ timeout: 1000 });
    }).toPass();
  }
  await expect(page.getByText("Done", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Answer in my notes" }).click();
  await expect(page.getByRole("complementary", { name: "My notes" }).getByText(/Sign in to keep notes/)).toBeVisible();
  await page.goto("/read");
  await expect(page.getByRole("link", { name: /Today.s read · Day 2/ })).toBeVisible();
});

test("home puts today's 30-day plan first", async ({ page, context, baseURL }) => {
  await context.addCookies([{ name: "collection", value: "voa", url: baseURL ?? "http://localhost:3000" }]);
  await page.goto("/");
  const plan = page.getByRole("region", { name: "Day 1" });
  await expect(plan).toBeVisible();
  await expect(plan.getByRole("link", { name: /Daily read/ })).toHaveAttribute("href", "/read/read-000001");
  await expect(plan.getByRole("button", { name: "Mark done" })).toBeVisible();
  await expect(plan.getByRole("region", { name: "Today's words" }).getByRole("button")).toHaveCount(10);
  await plan.getByRole("link", { name: "All days" }).click();
  await page.waitForURL(/\/course\/30-days$/);
});

test("the 30-day plan with Bob has its own videos, with words from the video and the article", async ({ page, context, baseURL }) => {
  await context.addCookies([{ name: "collection", value: "bob", url: baseURL ?? "http://localhost:3000" }]);
  await openPage(page, "/course/30-days");
  const day = page.getByRole("region", { name: "Day 9" });
  await expect(async () => {
    await page.getByRole("button", { name: /^Day 9,/ }).click();
    await expect(day).toBeVisible({ timeout: 1000 });
  }).toPass();
  await expect(day.getByRole("link", { name: "Watch and shadow At a Hotel" })).toBeVisible();
  const words = day.getByRole("region", { name: "Today's words" });
  await expect(words.getByRole("button", { name: /^complimentary/ })).toBeVisible();
  await words.getByRole("button", { name: /^reputation/ }).click();
  const details = page.getByRole("dialog", { name: "reputation" });
  await expect(details.getByText("This restaurant has a good reputation.")).toBeVisible();
  await expect(details.getByText("Any time", { exact: true })).toBeVisible();
  await expect(details.getByRole("heading", { name: "In the article" })).toBeVisible();
  await details.getByRole("button", { name: "Previous" }).click();
  await expect(details).toBeHidden();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(day).toBeVisible();
});

test("a day's talk with Emma counts the words used and ticks its day in the 30-day plan", async ({ page, context, baseURL }) => {
  await context.addCookies([{ name: "collection", value: "bob", url: baseURL ?? "http://localhost:3000" }]);
  const line = (text: string) => ({ text, sig: "x", sayUrl: null });
  await page.route("**/api/speak/talk", (route) => {
    const isStart = route.request().postData()?.includes('"action":"start"');
    return route.fulfill({ json: isStart ? { line: line("Hi! How are you?") } : { said: "Not much. I memorized a song.", line: line("Nice to meet you. Bye!"), isOver: true } });
  });
  await page.route("**/api/speak/feedback", (route) => route.fulfill({ json: { transcript: "Not much. I memorized a song.", feedback: null } }));
  await openPage(page, "/course/30-days");
  const dayTwo = page.getByRole("region", { name: "Day 2" });
  const openDayTwo = async () => {
    await expect(async () => {
      await page.getByRole("button", { name: /^Day 2,/ }).click();
      await expect(dayTwo).toBeVisible({ timeout: 1000 });
    }).toPass();
  };
  await expect(page.getByRole("region", { name: "Day 1" }).getByRole("link", { name: "Start watching" })).toBeVisible();
  await openDayTwo();
  await expect(dayTwo.getByRole("button", { name: "Mark done" })).toBeVisible();
  await dayTwo.getByRole("link", { name: /Small talk with Emma/ }).click();
  const screen = page.getByRole("dialog", { name: "Talk with Emma" });
  await expect(screen.getByRole("region", { name: "Today's words" }).getByRole("button")).toHaveCount(10);
  await screen.getByRole("button", { name: "Type", exact: true }).click();
  await screen.getByRole("button", { name: "Start talking" }).click();
  await screen.getByLabel("Your answer").fill("Not much. I memorized a song.");
  await screen.getByRole("button", { name: "Send" }).click();
  await screen.getByRole("button", { name: "See how I did" }).click();
  await expect(screen.getByRole("heading", { name: "You used 2 of 10 words" })).toBeVisible();
  // Signed out, the tick stays on this device.
  await expect.poll(() => page.evaluate(() => localStorage.getItem("plan-30-speak-done"))).toBe("[2]");
  await screen.getByRole("link", { name: "Back to the plan" }).click();
  await page.waitForURL(/\/course\/30-days$/);
  await expect(page.getByRole("region", { name: "Week 1" }).getByRole("button")).toHaveCount(7);
  await openDayTwo();
  await expect(dayTwo.getByRole("button", { name: "Done", exact: true })).toBeVisible();
});

test("Day 30 has the Day 1 talk again and puts the two side by side", async ({ page, context, baseURL }) => {
  await context.addCookies([{ name: "collection", value: "bob", url: baseURL ?? "http://localhost:3000" }]);
  const line = (text: string) => ({ text, sig: "x", sayUrl: null });
  await page.route("**/api/speak/talk", (route) => {
    const isStart = route.request().postData()?.includes('"action":"start"');
    return route.fulfill({
      json: isStart ? { line: line("It's Day 30! What's one thing people don't know about you?") } : { said: "I grew up on a farm. How about you?", line: line("Bye!"), isOver: true },
    });
  });
  await page.route("**/api/speak/feedback", (route) => route.fulfill({ json: { transcript: "", feedback: null } }));
  await page.route("**/api/speak/talks?**", (route) =>
    route.fulfill({
      json: route.request().url().includes("first=plan")
        ? { talk: { day: 1, turns: [{ ai: "What's one thing people don't know about you?", said: "I like cat.", mistakes: 1 }] } }
        : { talks: [] },
    }),
  );
  await openPage(page, "/course/30-days/talk/30");
  const screen = page.getByRole("dialog", { name: "Talk with Emma" });
  await expect(screen.getByText(/This is your Day 1 talk again, about "How to Describe Yourself"/)).toBeVisible();
  await expect(screen.getByRole("region", { name: "Words from Day 1" }).getByRole("button", { name: /^afraid of/ })).toBeVisible();
  await screen.getByRole("button", { name: "Type", exact: true }).click();
  await screen.getByRole("button", { name: "Start talking" }).click();
  await screen.getByLabel("Your answer").fill("I grew up on a farm. How about you?");
  await screen.getByRole("button", { name: "Send" }).click();
  await screen.getByRole("button", { name: "See how I did" }).click();
  const compare = screen.getByRole("region", { name: "Day 1 and Day 30" });
  await expect(compare.getByRole("row", { name: "Words in an answer 3 9" })).toBeVisible();
  await expect(compare.getByRole("row", { name: "Questions you asked 0 1" })).toBeVisible();
  await expect(compare.getByText("I like cat.")).toBeVisible();
  await expect(compare.getByText("I grew up on a farm. How about you?")).toBeVisible();
});

test("a scene to dub opens from Speaking, with its lines to practise", async ({ page }) => {
  await page.goto("/speak");
  const tabs = page.getByRole("navigation", { name: "Speaking" });
  await expect(tabs.getByRole("link", { name: "Situations" })).toHaveAttribute("aria-current", "page");
  await tabs.getByRole("link", { name: "Dub it" }).click();
  await page.waitForURL(/\/speak\/dub$/);
  await expect(page.locator('main a[href^="/speak/dub/"]')).toHaveCount(30);
  await page.goto("/speak/dub/hotel-check-in");
  await expect(page.getByRole("button", { name: "Watch the scene" })).toBeVisible();
  await expect(async () => {
    await page.getByRole("tab", { name: "2. Practice" }).click();
    await expect(page.getByText("Line 1 of 9")).toBeVisible({ timeout: 1000 });
  }).toPass();
  await page.getByRole("button", { name: "Next line" }).click();
  await expect(page.getByText("Are you checking in?")).toBeVisible();
  await page.getByRole("tab", { name: "3. Dub" }).click();
  await expect(page.getByRole("button", { name: "Start dubbing" })).toBeVisible();
});
