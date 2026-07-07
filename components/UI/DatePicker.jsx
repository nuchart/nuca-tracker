"use client";

import { useMemo, useState } from "react";
import * as Popover from "@radix-ui/react-popover";
import { CalendarDays, ChevronDown } from "lucide-react";

import Calendar from "./Calendar";

import {
  formatApiDate,
  formatDisplayDate,
} from "@/lib/format";

export default function DatePicker({
  value,
  onChange,
  minDate,
  maxDate,
}) {
  const [open, setOpen] = useState(false);

  const parseDate = (dateString) => {
    if (!dateString) return undefined;

    const [day, month, year] = dateString.split("/");

    return new Date(
      Number(year),
      Number(month) - 1,
      Number(day)
    );
  };

  const selectedDate = useMemo(() => {
    return parseDate(value);
  }, [value]);

  const handleSelect = (date) => {
    if (!date) return;

    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");

    onChange(formatApiDate(`${yyyy}-${mm}-${dd}`));

    setOpen(false);
  };

  return (
    <Popover.Root
      open={open}
      onOpenChange={setOpen}
    >
      <Popover.Trigger asChild>
        <button
          className="flex items-center gap-3 rounded-2xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-white backdrop-blur-xl transition-all hover:border-blue-500/40 hover:bg-slate-800 hover:shadow-xl active:scale-[0.98]"
        >
          <CalendarDays
            size={20}
            className="text-blue-400"
          />

          <span className="font-medium">
            {formatDisplayDate(value)}
          </span>

          <ChevronDown
            size={18}
            className={`transition ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          sideOffset={10}
          align="end"
          className="z-50 rounded-3xl border border-slate-700 bg-slate-900/95 p-5 shadow-2xl backdrop-blur-xl"
        >
          <Calendar
            selected={selectedDate}
            onSelect={handleSelect}
            fromDate={parseDate(minDate)}
            toDate={parseDate(maxDate)}
          />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}