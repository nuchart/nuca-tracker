import Image from "next/image";
import { LoaderCircle } from "lucide-react";

import DatePicker from "@/components/UI/DatePicker";

export default function Hero({
  dashboard,
  selectedDate,
  onDateChange,
  refreshing,
  minDate,
  maxDate,
}) {
  return (
    <section className="relative overflow-hidden rounded-3xl shadow-2xl">
      {/* Banner */}
      <div className="relative h-[300px] overflow-hidden md:h-[420px] lg:h-[500px]">
        <Image
          src="/banner/banner.jpg"
          alt="Nuchart Streams"
          fill
          priority
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-slate-950/20" />

        {/* Content */}
        <div className="absolute inset-0 flex items-end">
          <div className="flex w-full flex-col justify-between gap-8 p-6 md:flex-row md:items-end md:p-10">
            {/* Left */}
            <div className="max-w-xl">
              <Image
                src="/logo/logov1.png"
                alt="Nuchart Streams"
                width={200}
                height={60}
                priority
                className="mb-6 h-auto w-40 md:w-52"
              />

              <h1 className="text-3xl font-bold leading-tight text-white md:text-5xl">
                Track Nuca&apos;s Spotify Performance
              </h1>

              <div className="mt-8">
                <p className="text-xs uppercase tracking-widest text-slate-400">
                  Last Update
                </p>

                <p className="mt-1 text-lg font-semibold text-white">
                  {dashboard?.lastUpdate ?? "-"}
                </p>
              </div>
            </div>

            {/* Desktop */}
            <div className="hidden flex-col items-end gap-3 md:flex">
              <DatePicker
                value={selectedDate}
                onChange={onDateChange}
                minDate={minDate}
                maxDate={maxDate}
              />

              {refreshing && (
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <LoaderCircle
                    size={16}
                    className="animate-spin"
                  />

                  <span>Updating data...</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div className="border-t border-white/10 bg-slate-900 p-5 md:hidden">
        <div className="flex flex-col gap-3">
          <DatePicker
            value={selectedDate}
            onChange={onDateChange}
            minDate={minDate}
            maxDate={maxDate}
          />

          {refreshing && (
            <div className="flex items-center justify-center gap-2 text-sm text-slate-300">
              <LoaderCircle
                size={16}
                className="animate-spin"
              />

              <span>Updating data...</span>
            </div>
          )}
        </div>
      </div>
    </section>
);
}