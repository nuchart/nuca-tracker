export default function StatsSkeleton() {
  return (
    <section>
      {/* Section Title */}
      <div className="mb-8 space-y-3">
        <div className="h-8 w-72 animate-pulse rounded-lg bg-slate-800" />
        <div className="h-4 w-96 max-w-full animate-pulse rounded bg-slate-800" />
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            className="rounded-3xl border border-slate-800 bg-slate-900 p-6"
          >
            {/* Icon */}
            <div className="mb-6 h-12 w-12 animate-pulse rounded-2xl bg-slate-800" />

            {/* Title */}
            <div className="mb-3 h-4 w-28 animate-pulse rounded bg-slate-800" />

            {/* Value */}
            <div className="h-9 w-40 animate-pulse rounded bg-slate-800" />

            {/* Daily */}
            <div className="mt-6 h-8 w-28 animate-pulse rounded-full bg-slate-800" />
          </div>
        ))}
      </div>
    </section>
  );
}