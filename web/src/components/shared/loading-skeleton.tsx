export function PageLoadingSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-7 w-48 rounded-lg bg-slate-200" />
          <div className="h-4 w-72 rounded bg-slate-200" />
        </div>
        <div className="h-9 w-32 rounded-lg bg-slate-200" />
      </div>
      <div className="rounded-xl border border-border bg-card p-5 space-y-4">
        <div className="h-9 w-full max-w-md rounded-lg bg-slate-200" />
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-11 w-full rounded bg-slate-100" />
          ))}
        </div>
      </div>
    </div>
  );
}
