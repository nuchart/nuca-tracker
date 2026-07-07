import {
  Users,
  UserRound,
  Disc3,
  Activity,
} from "lucide-react";

import StatCard from "./StatCard";

export default function Stats({
  overview,
}) {
  if (!overview) return null;

  return (
    <section>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white">
          Spotify Performance Overview
        </h2>

        <p className="mt-2 text-slate-400">
          Track monthly listeners, followers,
          and stream performance across Nuca
          Spotify catalog.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={<Users size={22} />}
          title="Monthly Listeners"
          value={overview.monthlyListeners.total.text}
          daily={overview.monthlyListeners.daily.text}
          trend={overview.monthlyListeners.daily.trend}
        />

        <StatCard
          icon={<UserRound size={22} />}
          title="Followers"
          value={overview.followers.total.text}
          daily={overview.followers.daily.text}
          trend={overview.followers.daily.trend}
        />

        <StatCard
          icon={<Disc3 size={22} />}
          title="Total Catalog"
          value={overview.catalog.totalStreams.text}
        />

        <StatCard
          icon={<Activity size={22} />}
          title="Total Daily Streams"
          value={overview.catalog.dailyStreams.text}
        />
      </div>
    </section>
  );
}