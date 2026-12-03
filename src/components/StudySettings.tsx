"use client";

import { useEffect, useState, useTransition } from "react";
import { updateSettings } from "@/app/actions";
import { getPushSupport, isDeviceSubscribed, turnOffNotifications, turnOnNotifications, type NotificationKind, type PushSupport } from "@/lib/push";
import type { UserSettings } from "@/lib/user-data";

const GOALS = [5, 10, 15, 20, 30, 45, 60] as const;

const MAX_PHRASE_TIMES = 6;
// Minutes after midnight, as 9:05.
const formatTime = (minutes: number) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
// "09:05" from a time input, as minutes after midnight.
const parseTime = (value: string) => {
  const [hour, minute] = value.split(":").map(Number);
  return Number.isInteger(hour) && Number.isInteger(minute) ? hour * 60 + minute : null;
};

const ON_ELSEWHERE = "On for another device. Turn it on to get it here too.";

const ERROR_TEXT: Record<string, string> = {
  denied: "Notifications are blocked. Allow them for this site in your browser settings.",
  "not-configured": "Reminders aren't set up on this server yet.",
};

interface StudySettingsProps {
  initial: UserSettings;
}

export function StudySettings({ initial }: StudySettingsProps) {
  const [goal, setGoal] = useState(initial.dailyGoalMinutes);
  // On for the account; a device shows them on only once it has subscribed too.
  const [remindersFlag, setRemindersFlag] = useState(initial.remindersEnabled);
  const [phraseFlag, setPhraseFlag] = useState(initial.phraseEnabled);
  const [isDeviceOn, setIsDeviceOn] = useState(false);
  const isReminding = remindersFlag && isDeviceOn;
  const isPhrasing = phraseFlag && isDeviceOn;
  const [times, setTimes] = useState(initial.phraseTimes);
  const [draftTime, setDraftTime] = useState("");
  const [support, setSupport] = useState<PushSupport>("unsupported");
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    // Feature detection only works in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSupport(getPushSupport());
    void isDeviceSubscribed()
      .then(setIsDeviceOn)
      .catch(() => setIsDeviceOn(false));
  }, []);

  const handleGoal = (minutes: (typeof GOALS)[number]) => {
    const previous = goal;
    setGoal(minutes);
    setMessage(null);
    startTransition(async () => {
      const result = await updateSettings({ dailyGoalMinutes: minutes });
      if (!result.ok) {
        setGoal(previous);
        setMessage("Couldn't save your goal. Please try again.");
      }
    });
  };

  const handleToggle = (kind: NotificationKind) => {
    const isOn = kind === "phrases" ? isPhrasing : isReminding;
    const isOtherOn = kind === "phrases" ? isReminding : isPhrasing;
    const setFlag = kind === "phrases" ? setPhraseFlag : setRemindersFlag;
    setMessage(null);
    startTransition(async () => {
      try {
        const result = isOn ? await turnOffNotifications(kind, isOtherOn) : await turnOnNotifications(kind);
        if (result.ok) {
          setFlag(!isOn);
          setIsDeviceOn(!isOn || isOtherOn);
          if (!isOn) {
            setMessage(
              kind === "phrases"
                ? "Done. A phrase will pop up at the times you picked."
                : "Done. We'll remind you in the evening if you haven't reached your goal.",
            );
          }
        } else {
          setMessage(ERROR_TEXT[result.error] ?? "Something went wrong. Please try again.");
        }
      } catch {
        setMessage("Something went wrong. Please try again.");
      }
    });
  };

  const handleTimes = (next: number[]) => {
    const previous = times;
    setTimes(next.toSorted((a, b) => a - b));
    setMessage(null);
    startTransition(async () => {
      const result = await updateSettings({ phraseTimes: next });
      if (!result.ok) {
        setTimes(previous);
        setMessage("Couldn't save the times. Please try again.");
      }
    });
  };

  return (
    <section id="goal" className="scroll-mt-24 card p-5">
      <h2 className="text-lg font-bold text-ink">Daily goal</h2>
      <p className="mt-1 text-sm text-muted">Minutes of active study per day: watching, shadowing, the course and review.</p>
      <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Daily goal in minutes">
        {GOALS.map((minutes) => (
          <button
            key={minutes}
            type="button"
            role="radio"
            aria-checked={goal === minutes}
            disabled={isPending}
            onClick={() => handleGoal(minutes)}
            className={`min-h-11 min-w-14 rounded-xl border-2 px-3 text-sm font-bold transition-colors ${
              goal === minutes ? "border-brand bg-brand text-on-brand" : "border-line bg-cream text-ink hover:border-brand"
            }`}
          >
            {minutes} min
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-ink">Evening reminder</h3>
          <p className="text-sm text-muted">
            {support === "needs-install"
              ? "On iPhone, tap Share → Add to Home Screen, open the app from there, then turn this on."
              : support === "unsupported"
                ? "This browser can't show notifications."
                : "One notification around 7 pm (Vietnam time) on days you haven't reached your goal."}
          </p>
          {support === "supported" && remindersFlag && !isDeviceOn && <p className="mt-1 text-sm font-semibold text-brand">{ON_ELSEWHERE}</p>}
        </div>
        {support === "supported" && (
          <Switch label="Evening reminder" isOn={isReminding} isDisabled={isPending} onToggle={() => handleToggle("reminders")} />
        )}
      </div>

      {support === "supported" && (
        <div className="mt-5 border-t border-line pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-ink">Phrase reminders</h3>
              <p className="text-sm text-muted">A random everyday phrase with its meaning, at the times you pick (your time zone).</p>
              {phraseFlag && !isDeviceOn && <p className="mt-1 text-sm font-semibold text-brand">{ON_ELSEWHERE}</p>}
            </div>
            <Switch label="Phrase reminders" isOn={isPhrasing} isDisabled={isPending} onToggle={() => handleToggle("phrases")} />
          </div>
          {isPhrasing && (
            <div className="mt-4 flex flex-wrap items-center gap-2" aria-label="Phrase reminder times">
              {times.map((time) => (
                <span key={time} className="flex min-h-11 items-center gap-1 rounded-xl border-2 border-brand bg-cream pl-3 text-sm font-bold text-ink">
                  {formatTime(time)}
                  <button
                    type="button"
                    aria-label={`Remove ${formatTime(time)}`}
                    disabled={isPending || times.length === 1}
                    onClick={() => handleTimes(times.filter((t) => t !== time))}
                    className="flex size-9 items-center justify-center rounded-lg text-muted hover:text-ink disabled:opacity-40"
                  >
                    ×
                  </button>
                </span>
              ))}
              {times.length < MAX_PHRASE_TIMES && (
                <form
                  className="flex items-center gap-2"
                  onSubmit={(event) => {
                    event.preventDefault();
                    const time = parseTime(draftTime);
                    if (time === null) return;
                    setDraftTime("");
                    if (!times.includes(time)) handleTimes([...times, time]);
                  }}
                >
                  <input
                    type="time"
                    aria-label="New time"
                    required
                    value={draftTime}
                    onChange={(event) => setDraftTime(event.target.value)}
                    className="min-h-11 rounded-xl border-2 border-line bg-cream px-3 text-sm font-bold text-ink focus:border-brand"
                  />
                  <button
                    type="submit"
                    disabled={isPending || draftTime === ""}
                    className="min-h-11 rounded-xl border-2 border-line bg-cream px-3 text-sm font-bold text-ink hover:border-brand disabled:opacity-40"
                  >
                    Add
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      )}
      {message && <p className="mt-3 text-sm font-semibold text-brand">{message}</p>}
    </section>
  );
}

interface SwitchProps {
  label: string;
  isOn: boolean;
  isDisabled: boolean;
  onToggle: () => void;
}

function Switch({ label, isOn, isDisabled, onToggle }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      aria-label={label}
      disabled={isDisabled}
      onClick={onToggle}
      className={`relative h-8 w-14 shrink-0 rounded-full transition-colors ${isOn ? "bg-brand" : "bg-line"}`}
    >
      <span className={`absolute top-1 size-6 rounded-full bg-surface shadow transition-[left] ${isOn ? "left-7" : "left-1"}`} />
    </button>
  );
}
