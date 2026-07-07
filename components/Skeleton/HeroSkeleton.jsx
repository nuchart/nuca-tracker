export default function HeroSkeleton() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900">
      {/* Background */}
      <div className="h-[300px] animate-pulse bg-slate-800 md:h-[360px]" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">
        {/* Top */}
        <div className="flex items-start justify-between">
          <div className="space-y-4">
            <div className="h-16 w-16 animate-pulse rounded-2xl bg-slate-700" />

            <div className="h-8 w-56 animate-pulse rounded bg-slate-700" />

            <div className="h-4 w-72 animate-pulse rounded bg-slate-700" />
          </div>

          <div className="hidden md:block">
            <div className="h-12 w-44 animate-pulse rounded-xl bg-slate-700" />
          </div>
        </div>

        {/* Bottom */}
        <div className="flex items-end justify-between">
          <div className="space-y-3">
            <div className="h-4 w-28 animate-pulse rounded bg-slate-700" />
            <div className="h-10 w-36 animate-pulse rounded bg-slate-700" />
          </div>

          <div className="md:hidden">
            <div className="h-12 w-44 animate-pulse rounded-xl bg-slate-700" />
          </div>
        </div>
      </div>
    </section>
  );
}