"use client";

import { DayPicker } from "react-day-picker";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Calendar({
  selected,
  onSelect,
  fromDate,
  toDate,
}) {
  return (
    <DayPicker
  mode="single"
  selected={selected}
  onSelect={(date) => {
    if (!date) return;

    if (fromDate && date < fromDate) return;

    if (toDate && date > toDate) return;

    onSelect(date);
  }}
  disabled={(date) => {
    if (!fromDate || !toDate) return false;

    return date < fromDate || date > toDate;
  }}
/>
  );
}