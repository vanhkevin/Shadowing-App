"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { StudyTimer } from "@/components/StudyTimer";
import { VideoFacade } from "@/components/VideoFacade";
import { VoiceRecorder } from "@/components/VoiceRecorder";
import { DubReport } from "@/components/speak/DubReport";
import { DubSubtitles, DubTimeline } from "@/components/speak/DubSubtitles";
import type { DubScene } from "@/data/dub-scenes";
import { useDub } from "@/hooks/useDub";

const STEPS = [
  { id: "watch", label: "1. Watch" },
  { id: "practice", label: "2. Practice" },
  { id: "dub", label: "3. Dub" },
] as const;

type Step = (typeof STEPS)[number]["id"];

const SLOW_RATE = 0.75;

interface DubStudioProps {
  scene: DubScene;
}

// One scene in three steps: hear it, practise its lines, then speak them over the silent picture.
export function DubStudio({ scene }: DubStudioProps) {
  const [step, setStep] = useState<Step>("watch");
  const [lineIndex, setLineIndex] = useState(0);
  const dub = useDub(scene);
  const { phase, reports, error } = dub;
  const { containerRef, isActivated, isReady, currentTime } = dub.video;
  const { lines } = scene;
  const line = lines[lineIndex];
  const isRunning = phase !== "idle";

  const openStep = (next: Step) => {
    dub.cancel();
    setStep(next);
  };
  const openLine = (index: number) => {
    dub.cancel();
    setLineIndex(index);
  };
  const playLine = (rate = 1) => dub.playOriginal(line.start, line.end, rate);

  const handleFacade = () => {
    if (step === "practice") return void playLine();
    if (step === "dub") return void dub.record(null);
    void dub.watch();
  };

  const stopButton = (label: string) => (
    <button type="button" onClick={dub.cancel} disabled={!isReady} className="btn-3d w-full py-3">
      <Icon name="stop" className="size-5" />
      {isReady ? label : "Loading the video…"}
    </button>
  );

  return (
    <div className="mt-3 space-y-4">
      <StudyTimer isBusy={isRunning} />
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
        <div ref={containerRef} className="absolute inset-0 [&_iframe]:size-full" />
        {!isActivated && <VideoFacade videoId={scene.videoId} onPlay={handleFacade} />}
      </div>

      <div role="tablist" aria-label="Steps" className="flex rounded-xl border border-line bg-surface p-0.5">
        {STEPS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={step === id}
            onClick={() => openStep(id)}
            className={`min-h-11 flex-1 rounded-lg text-sm font-bold ${step === id ? "bg-brand text-on-brand" : "text-muted"}`}
          >
            {label}
          </button>
        ))}
      </div>

      {step === "watch" && (
        <section aria-label="Watch" className="space-y-4">
          <DubSubtitles lines={lines} time={currentTime} isRunning={isRunning} />
          {isRunning ? (
            stopButton("Stop")
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <button type="button" onClick={dub.watch} className="btn-3d btn-brand py-3">
                <Icon name="play" className="size-5" />
                Watch the scene
              </button>
              <button type="button" onClick={() => openStep("practice")} className="btn-3d btn-soft py-3">
                Practise the lines
              </button>
            </div>
          )}
        </section>
      )}

      {step === "practice" && (
        <section aria-label="Practice" className="space-y-4">
          <div className="card p-4">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => openLine(lineIndex - 1)}
                disabled={lineIndex === 0}
                aria-label="Previous line"
                className="grid size-11 place-items-center rounded-full text-ink hover:bg-cream disabled:opacity-30"
              >
                <Icon name="prev" className="size-5" />
              </button>
              <p className="text-sm font-bold text-muted">
                Line {lineIndex + 1} of {lines.length}
              </p>
              <button
                type="button"
                onClick={() => openLine(lineIndex + 1)}
                disabled={lineIndex === lines.length - 1}
                aria-label="Next line"
                className="grid size-11 place-items-center rounded-full text-ink hover:bg-cream disabled:opacity-30"
              >
                <Icon name="next" className="size-5" />
              </button>
            </div>
            <p lang="en" className="my-3 text-center text-2xl font-extrabold leading-snug text-ink">
              {line.text}
            </p>
            <div className="flex justify-center gap-2">
              <button type="button" onClick={() => playLine()} className="btn-3d btn-soft px-4 py-2 text-sm">
                <Icon name="volume" className="size-4" />
                Listen
              </button>
              <button type="button" onClick={() => playLine(SLOW_RATE)} className="btn-3d btn-soft px-4 py-2 text-sm">
                Slower
              </button>
            </div>
          </div>
          <VoiceRecorder
            key={lineIndex}
            target={line.text}
            onPlayOriginal={() => playLine()}
            originalDurationSec={line.end - line.start}
            onBeforeRecord={dub.cancel}
            recordLabel="Say this line"
            hasAutoCycle
          />
          <button type="button" onClick={() => openStep("dub")} className="btn-3d btn-brand w-full py-3">
            <Icon name="mic" className="size-5" />
            I&apos;m ready to dub
          </button>
        </section>
      )}

      {step === "dub" && (
        <section aria-label="Dub" className="space-y-4">
          <DubSubtitles lines={phase === "recording" && dub.target !== null ? [lines[dub.target]] : lines} time={currentTime} isRunning={isRunning} />
          <DubTimeline scene={scene} time={currentTime} reports={reports} />
          {phase === "recording" ? (
            <>
              {stopButton("Cancel")}
              <p className="text-center text-sm text-muted">Recording. The sound is off: speak each line as it fills with colour.</p>
            </>
          ) : phase === "working" ? (
            <p role="status" className="py-3 text-center font-semibold text-muted">
              Putting your voice on the scene…
            </p>
          ) : phase === "idle" ? (
            <div className={reports ? "grid grid-cols-2 gap-3" : ""}>
              {reports && (
                <button type="button" onClick={dub.replay} className="btn-3d btn-brand py-3">
                  <Icon name="play" className="size-5" />
                  Play my dub
                </button>
              )}
              <button type="button" onClick={() => dub.record(null)} className={`btn-3d w-full py-3 ${reports ? "btn-soft" : "btn-brand"}`}>
                <Icon name={reports ? "repeat" : "mic"} className="size-5" />
                {reports ? "Dub it again" : "Start dubbing"}
              </button>
            </div>
          ) : (
            stopButton("Stop")
          )}
          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}
          {reports && phase !== "recording" && <DubReport lines={lines} reports={reports} isBusy={isRunning} onRedo={dub.record} />}
        </section>
      )}
    </div>
  );
}
