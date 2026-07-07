import TableHeader from "./TableHeader";
import TrackRow from "./TrackRow";

import { TRACK_IMAGES } from "@/lib/trackImages";

export default function StreamTable({
  title,
  cover,
  data,
}) {
  if (!data) return null;

  return (
      <section
      className="
        overflow-hidden
        rounded-2xl

        bg-[#040c1d]

        ring-1
        ring-white/2
      "
      >
      <TableHeader
        title={title}
        cover={cover}
        totalTracks={data.tracks.length}
        totalStreams={data.summary.totalStreams.text}
        dailyStreams={data.summary.dailyStreams.text}
      />

      <table className="w-full table-fixed">

        {/* Header        */}

        <thead className="text-xs">

          <tr>

            <th className="w-[57px] px-3 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              
            </th>

            <th className="px-2 py-3 text-left text-xs  tracking-wider text-slate-500">
              Track
            </th>

            <th className="w-[110px] px-2 py-3 text-right text-xs tracking-wider text-slate-500">
              Streams
            </th>

            <th className="w-[100px] px-2 py-3 text-right text-xs  tracking-wider text-slate-500">
              Daily
            </th>

          </tr>

        </thead>



        {/* Body */}

        <tbody>

          {data.tracks.map((track) => (

            <TrackRow
              key={track.track}
              track={track}
              cover={
                TRACK_IMAGES[track.track] ??
                "/covers/default.jpg"
              }
            />

          ))}

        </tbody>

      </table>

    </section>
  );
}