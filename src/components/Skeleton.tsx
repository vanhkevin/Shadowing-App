// Loading placeholders shaped like what is coming, so nothing jumps when it arrives.

export function ListSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="mt-4 space-y-3" aria-busy="true" aria-label="Loading">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="card flex animate-pulse items-center gap-4 p-4">
          <div className="size-12 shrink-0 rounded-2xl bg-line" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-2/3 rounded-full bg-line" />
            <div className="h-3 w-1/2 rounded-full bg-line/70" />
          </div>
        </div>
      ))}
    </div>
  );
}

// The big card with the next step, two cards under it and a row.
export function HomeSkeleton() {
  return (
    <div className="animate-pulse space-y-3" aria-busy="true" aria-label="Loading">
      <div className="h-44 rounded-[1.75rem] bg-line" />
      <div className="grid grid-cols-2 gap-3">
        <div className="card h-36" />
        <div className="card h-36" />
      </div>
      <div className="card h-20" />
      <div className="card h-20" />
    </div>
  );
}

// The course: its header, the big card and the weeks.
export function CourseSkeleton() {
  return (
    <div className="animate-pulse space-y-3" aria-busy="true" aria-label="Loading">
      <div className="h-44 rounded-[1.75rem] bg-line" />
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="card h-20" />
      ))}
    </div>
  );
}

// A lesson: where it belongs, its title and its parts.
export function LessonPageSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="animate-pulse" aria-busy="true" aria-label="Loading">
      <div className="mt-3 h-5 w-24 rounded-full bg-line" />
      <div className="mt-5 h-3 w-32 rounded-full bg-line/70" />
      <div className="mt-2 h-7 w-3/4 rounded-full bg-line" />
      <div className="mt-6 h-2.5 rounded-full bg-line" />
      <div className="mt-5 space-y-5">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="flex items-center gap-4 p-2">
            <div className="size-12 shrink-0 rounded-full bg-line" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-2/3 rounded-full bg-line" />
              <div className="h-3 w-1/3 rounded-full bg-line/70" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LessonSkeleton() {
  return (
    <div className="mx-auto flex h-dvh w-full max-w-7xl animate-pulse flex-col" aria-busy="true" aria-label="Preparing your lesson">
      <div className="flex items-center gap-3 border-b border-line px-4 pb-3 pt-[calc(env(safe-area-inset-top)+0.75rem)]">
        <div className="size-10 rounded-full bg-line" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-1/2 rounded-full bg-line" />
          <div className="h-3 w-1/4 rounded-full bg-line/70" />
        </div>
      </div>
      <div className="aspect-video w-full bg-line lg:mx-6 lg:mt-6 lg:w-auto lg:max-w-3xl lg:rounded-3xl" />
      <div className="space-y-3 p-4">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="space-y-2 rounded-2xl p-2">
            <div className="h-4 w-11/12 rounded-full bg-line" />
            <div className="h-4 w-3/5 rounded-full bg-line/70" />
          </div>
        ))}
      </div>
    </div>
  );
}
