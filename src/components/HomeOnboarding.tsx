"use client";

import Link from "next/link";
import { useState, useTransition, type ReactNode } from "react";
import { updateSettings } from "@/app/actions";
import { CollectionPicker } from "@/components/CollectionPicker";
import { Icon } from "@/components/Icon";
import type { Collection } from "@/data/collections";
import { LEVEL_STORAGE_KEY } from "@/data/placement";
import { useAuth } from "@/hooks/useAuth";
import type { CollectionCounts } from "@/lib/catalog";

type Step = "level" | "goal" | "collection";
type ChosenLevel = "A2" | "B1";

const LEVEL_CHOICES: { level: ChosenLevel; title: string; detail: string }[] = [
  { level: "A2", title: "Getting started", detail: "I understand slow, simple English about everyday things." },
  { level: "B1", title: "Comfortable", detail: "I follow most everyday talk, but fast speech is hard." },
];
const SPEED_FOR_LEVEL: Record<ChosenLevel, Collection["speed"]> = { A2: "slow", B1: "medium" };
const GOALS = [5, 10, 15, 20, 30] as const;
type Goal = (typeof GOALS)[number];

// First visit to Home: level, then a daily goal (signed in only, it is saved to the account), then the video
// collection. Picking the collection ends it: Home reloads with the course and videos.
export function HomeOnboarding({ counts }: { counts: CollectionCounts }) {
  const { user } = useAuth();
  const steps: Step[] = user ? ["level", "goal", "collection"] : ["level", "collection"];
  const [step, setStep] = useState<Step>("level");
  const [level, setLevel] = useState<ChosenLevel>("A2");
  const [goal, setGoal] = useState<Goal>(15);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const index = Math.max(0, steps.indexOf(step));

  const goNext = () => setStep(steps[Math.min(index + 1, steps.length - 1)]);

  const handleLevelNext = () => {
    try {
      localStorage.setItem(LEVEL_STORAGE_KEY, level);
    } catch {
      // Storage blocked: the library shows every level.
    }
    goNext();
  };

  const handleGoalNext = () => {
    setError(null);
    startTransition(async () => {
      const result = await updateSettings({ dailyGoalMinutes: goal });
      if (!result.ok) {
        setError("Couldn't save your goal. Please try again.");
        return;
      }
      goNext();
    });
  };

  return (
    <section className="mx-auto max-w-3xl">
      <div className="flex items-center gap-3">
        {index > 0 ? (
          <button type="button" onClick={() => setStep(steps[index - 1])} className="btn-3d size-11 shrink-0" aria-label="Back">
            <Icon name="back" className="size-5" />
          </button>
        ) : (
          <span className="size-11 shrink-0" />
        )}
        <div className="flex flex-1 gap-2" role="img" aria-label={`Step ${index + 1} of ${steps.length}`}>
          {steps.map((s, i) => (
            <span key={s} className={`h-2 flex-1 rounded-full transition-colors ${i <= index ? "bg-brand" : "bg-line"}`} />
          ))}
        </div>
        <span className="w-11 shrink-0 text-right text-sm font-semibold text-muted">
          {index + 1}/{steps.length}
        </span>
      </div>

      <div key={step} className="mt-8 animate-fade-up">
        {step === "level" && (
          <>
            <StepTitle title="What's your English level?" detail="We use it to pick videos that fit you. You can change it any time." />
            <div role="radiogroup" aria-label="Your level" className="mt-6 space-y-3">
              {LEVEL_CHOICES.map((choice) => (
                <ChoiceCard key={choice.level} isSelected={level === choice.level} onSelect={() => setLevel(choice.level)}>
                  <span className="tile size-12 text-lg font-extrabold">{choice.level}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-extrabold text-ink">
                      {choice.title} ({choice.level})
                    </span>
                    <span className="mt-0.5 block text-sm text-muted">{choice.detail}</span>
                  </span>
                </ChoiceCard>
              ))}
              <Link href="/placement" className="card pressable flex min-h-20 items-center gap-4 p-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-cream text-muted">
                  <Icon name="search" className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-extrabold text-ink">Not sure</span>
                  <span className="mt-0.5 block text-sm text-muted">Take a 3-minute check and we will tell you.</span>
                </span>
                <Icon name="chevronRight" className="size-5 shrink-0 text-muted" />
              </Link>
            </div>
            <StepFooter label="Next" onClick={handleLevelNext} />
          </>
        )}

        {step === "goal" && (
          <>
            <StepTitle title="How much time a day?" detail="Small and steady wins. You can change your goal later in Account." />
            <div role="radiogroup" aria-label="Daily goal" className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5">
              {GOALS.map((minutes) => (
                <button
                  key={minutes}
                  type="button"
                  role="radio"
                  aria-checked={goal === minutes}
                  onClick={() => setGoal(minutes)}
                  className={`card flex min-h-24 flex-col items-center justify-center transition-colors ${
                    goal === minutes ? "outline-2 -outline-offset-2 outline-brand" : "hover:bg-cream"
                  }`}
                >
                  <span className="text-3xl font-extrabold text-ink">{minutes}</span>
                  <span className="text-sm font-semibold text-muted">min</span>
                </button>
              ))}
            </div>
            {error && <p className="mt-3 text-sm font-semibold text-red-600">{error}</p>}
            <StepFooter label={isPending ? "Saving..." : "Next"} onClick={handleGoalNext} isDisabled={isPending} />
          </>
        )}

        {step === "collection" && (
          <>
            <StepTitle title="How fast do you want them to speak?" detail="Slow is easier to follow. Natural speed trains you for real conversations." />
            <div className="mt-6">
              <CollectionPicker current={null} counts={counts} recommendedSpeed={SPEED_FOR_LEVEL[level]} />
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function StepTitle({ title, detail }: { title: string; detail: string }) {
  return (
    <>
      <h1 className="text-2xl font-extrabold tracking-tight text-ink md:text-3xl">{title}</h1>
      <p className="mt-2 text-muted">{detail}</p>
    </>
  );
}

interface ChoiceCardProps {
  isSelected: boolean;
  onSelect: () => void;
  children: ReactNode;
}

function ChoiceCard({ isSelected, onSelect, children }: ChoiceCardProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={isSelected}
      onClick={onSelect}
      className={`card flex min-h-20 w-full items-center gap-4 p-4 text-left transition-colors ${
        isSelected ? "outline-2 -outline-offset-2 outline-brand" : "hover:bg-cream"
      }`}
    >
      {children}
      <span className={`grid size-6 shrink-0 place-items-center rounded-full border-2 ${isSelected ? "border-brand bg-brand text-on-brand" : "border-line"}`}>
        {isSelected && <Icon name="check" className="size-4" />}
      </span>
    </button>
  );
}

function StepFooter({ label, onClick, isDisabled = false }: { label: string; onClick: () => void; isDisabled?: boolean }) {
  return (
    <div className="sticky bottom-[calc(env(safe-area-inset-bottom)+5.5rem)] mt-8 bg-cream pb-4 pt-2 md:bottom-0">
      <button type="button" onClick={onClick} disabled={isDisabled} className="btn-3d btn-brand min-h-12 w-full px-8 text-lg sm:w-auto">
        {label}
      </button>
    </div>
  );
}
