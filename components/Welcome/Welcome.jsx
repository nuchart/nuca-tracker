import {
  CalendarClock,
  Activity,
} from "lucide-react";

export default function Welcome({
  dashboard,
  selectedDate,
}) {
  const isLatest =
    dashboard?.lastUpdate === selectedDate;

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-[0_10px_40px_rgba(0,0,0,.35)] transition-all duration-300">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        {/* LEFT */}
        <div>
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${
              isLatest
                ? "bg-green-500/15 text-green-400"
                : "bg-blue-500/15 text-blue-400"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isLatest
                  ? "bg-green-400"
                  : "bg-blue-400"
              }`}
            />

            {isLatest
              ? "LIVE DATA"
              : "HISTORICAL DATA"}
          </span>

          <h2 className="mt-4 text-2xl font-bold text-white">
            {isLatest
              ? "Spotify Performance Overview"
              : "Spotify Performance Snapshot"}
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-400">
            {isLatest
              ? "You're viewing the latest Spotify performance collected from Nuca's catalog."
              : `You're viewing Spotify statistics captured on ${selectedDate}.`}
          </p>
        </div>

        {/* RIGHT */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-950 px-5 py-4">
            <div className="mb-2 flex items-center gap-2 text-slate-400">
              <CalendarClock size={18} />
              <span className="text-xs uppercase tracking-wider">
                Last Update
              </span>
            </div>

            <p className="font-semibold text-white">
              {dashboard?.lastUpdate}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 px-5 py-4">
            <div className="mb-2 flex items-center gap-2 text-slate-400">
              <Activity size={18} />
              <span className="text-xs uppercase tracking-wider">
                Status
              </span>
            </div>

            <p
              className={`font-semibold ${
                isLatest
                  ? "text-green-400"
                  : "text-blue-400"
              }`}
            >
              {isLatest
                ? "Latest Data"
                : "Historical"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}