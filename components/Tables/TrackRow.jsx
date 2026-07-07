import TrackCover from "./TrackCover";

export default function TrackRow({
  track,
  cover,
}) {
  const trend = track.daily.trend;

  const trendColor = {
    up: "bg-green-500",
    down: "bg-red-500",
    same: "bg-white",
  }[trend];

  return (
    <tr
      className="
        group

        border-b
        border-white/5

        transition-all
        duration-200

        hover:bg-white/[0.025]
      "
    >

      {/* Cover */}
      <td className="w-[56px] px-3 py-3">
        <TrackCover
          src={cover}
          alt={track.track}
        />
      </td>

      {/* Track */}
      <td className="px-2 py-3">
        <p
          className="
            truncate
            text-sm
            font-medium
            text-white
            transition-colors
            duration-200
            group-hover:text-blue-200

            md:text-base
            md:truncate-none
          "
        >
          {track.track}
        </p>
      </td>

      {/* Total Streams */}
      <td className="whitespace-nowrap px-3 py-3 text-right">
        <span className="text-sm font-semibold text-white md:text-base">
          {track.total.text}
        </span>
      </td>

      {/* Daily Streams */}
      <td className="whitespace-nowrap px-3 py-3 text-right">
        <div className="inline-flex items-center justify-end gap-1">

          <span className="text-sm font-semibold text-white md:text-base">
            {track.daily.text}
          </span>

          <span
            className={`h-2 w-2 rounded-full ${trendColor}`}
          />

        </div>
      </td>

    </tr>
  );
}