// The 30-day plan: each day one course video, one speaking task and one daily read.
import { QUICK_TOPICS } from "./quick-answers";
import { TALK_SCENES } from "./talk-scenes";

export const PLAN_DAYS = 30;
export const PLAN_GROUP_SIZE = 10;
// Speaking ticks live in course_progress: one row per day, under this course id and block.
export const PLAN_COURSE_ID = "plan-30";
export const PLAN_SPEAK_BLOCK = "speak";

export interface SpeakTask {
  kind: string;
  title: string;
  href: string;
}

const PER_KIND = PLAN_DAYS / 3;

const quickQuestions: SpeakTask[] = QUICK_TOPICS.slice(0, PER_KIND).map((topic) => ({
  kind: "Quick questions",
  title: topic.topic,
  href: `/speak/topics/${topic.slug}`,
}));

const toTalkTask =
  (kind: string) =>
  ({ slug, title }: { slug: string; title: string }): SpeakTask => ({ kind, title, href: `/speak/talk/${slug}` });

const smallTalks = TALK_SCENES.filter((scene) => scene.isSmallTalk)
  .slice(0, PER_KIND)
  .map(toTalkTask("Small talk with Emma"));
const rolePlays = TALK_SCENES.filter((scene) => !scene.isSmallTalk)
  .slice(0, PER_KIND)
  .map(toTalkTask("Role play with Emma"));

// Quick questions, then small talk, then a role play, so the days get a little harder in turn.
export const SPEAK_TASKS: SpeakTask[] = Array.from(
  { length: PLAN_DAYS },
  (_, i) => [quickQuestions, smallTalks, rolePlays][i % 3][Math.floor(i / 3)],
);
