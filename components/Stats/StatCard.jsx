import {
  TrendingUp,
  TrendingDown,
} from "lucide-react";

export default function StatCard({
  icon,
  title,
  value,
  daily,
  trend,
}) {
  const isUp = trend === "up";

  return (
    <div className="
      rounded-3xl
      border border-slate-800
      bg-slate-900
      p-6
      transition-all
      duration-300
      hover:-translate-y-1
      hover:border-blue-500/30
      hover:shadow-[0_10px_40px_rgba(0,0,0,.35)]
    ">
      {/* Icon */}
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
        {icon}
      </div>

      {/* Title */}
      <p className="text-sm text-slate-400">
        {title}
      </p>

      {/* Value */}
      <h3 className="mt-2 text-2xl font-bold text-white">
        {value}
      </h3>

      {/* Daily */}
      {daily && (
        <div
          className={`mt-5 inline-flex items-center gap-2 rounded-full px-1 py-1 text-sm font-medium ${
            isUp
              ? "bg-green-500/10 text-green-400"
              : "bg-red-500/10 text-red-400"
          }`}
        >
          {isUp ? (
            <TrendingUp size={16} />
          ) : (
            <TrendingDown size={16} />
          )}

          {daily}
        </div>
      )}
    </div>
  );
}