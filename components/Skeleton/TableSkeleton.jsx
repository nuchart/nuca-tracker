export default function TableSkeleton() {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 p-5">

        {/* Left */}
        <div className="flex items-center gap-4">

          <div className="h-16 w-16 animate-pulse rounded-2xl bg-slate-800" />

          <div className="space-y-3">
            <div className="h-6 w-36 animate-pulse rounded bg-slate-800" />
            <div className="h-4 w-20 animate-pulse rounded bg-slate-800" />
          </div>

        </div>

        {/* Right */}
        <div className="space-y-3 text-right">

          <div className="h-6 w-32 animate-pulse rounded bg-slate-800 ml-auto" />
          <div className="h-4 w-24 animate-pulse rounded bg-slate-800 ml-auto" />

          <div className="h-6 w-28 animate-pulse rounded bg-slate-800 ml-auto" />
          <div className="h-4 w-20 animate-pulse rounded bg-slate-800 ml-auto" />

        </div>

      </div>

      {/* Table Header */}
      <div className="grid grid-cols-[60px_1fr_140px_120px] border-b border-slate-800 bg-slate-950 px-3 py-3">

        <div className="h-3 w-10 animate-pulse rounded bg-slate-800" />

        <div className="h-3 w-16 animate-pulse rounded bg-slate-800" />

        <div className="ml-auto h-3 w-24 animate-pulse rounded bg-slate-800" />

        <div className="ml-auto h-3 w-24 animate-pulse rounded bg-slate-800" />

      </div>

      {/* Rows */}
      {[...Array(8)].map((_, index) => (
        <div
          key={index}
          className="grid grid-cols-[60px_1fr_140px_120px] items-center border-b border-slate-800 px-3 py-3"
        >
          {/* Cover */}
          <div className="h-10 w-10 animate-pulse rounded-xl bg-slate-800" />

          {/* Track */}
          <div className="space-y-2">
            <div className="h-4 w-40 max-w-full animate-pulse rounded bg-slate-800" />
          </div>

          {/* Total */}
          <div className="ml-auto h-4 w-24 animate-pulse rounded bg-slate-800" />

          {/* Daily */}
          <div className="ml-auto flex items-center gap-1">
            <div className="h-4 w-20 animate-pulse rounded bg-slate-800" />
            <div className="h-3 w-3 animate-pulse rounded-full bg-slate-800" />
          </div>
        </div>
      ))}

    </section>
  );
}