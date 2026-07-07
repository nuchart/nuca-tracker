import TrackCover from "./TrackCover";

export default function TableHeader({
  title,
  cover,
  totalTracks,
  totalStreams,
  dailyStreams,
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-slate-800 p-4 md:p-5">

      {/* Left */}
      <div className="flex items-center gap-5">

        <TrackCover
          src={cover}
          alt={title}
          size="header"
        />

        <div>
          <h2 className="text-2xl font-bold text-white md:text-4xl">
            {title}
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            {totalTracks} Tracks
          </p>
        </div>

      </div>

      {/* Right */}
      <div className="text-right">

        <div>
          <p className="text-lg font-bold text-white md:text-1xl">
            {totalStreams}
          </p>
        </div>

        <div className="mt-3">
          <p className="text-lg font-bold text-white md:text-1xl">
            {dailyStreams}
          </p>
        </div>

      </div>

    </div>
  );
}