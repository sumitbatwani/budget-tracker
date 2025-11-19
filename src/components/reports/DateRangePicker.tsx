"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import dayjs from "dayjs";
import { CalendarIcon } from "lucide-react";

export default function DateRangePicker({ range, setRange }) {
  const presets = [
    {
      label: "Last 7 days",
      from: dayjs().subtract(7, "day").toDate(),
      to: new Date(),
    },
    {
      label: "Last 30 days",
      from: dayjs().subtract(30, "day").toDate(),
      to: new Date(),
    },
    {
      label: "Last 3 months",
      from: dayjs().subtract(3, "month").toDate(),
      to: new Date(),
    },
    {
      label: "This year",
      from: dayjs().startOf("year").toDate(),
      to: new Date(),
    },
    {
      label: "All time",
      from: null,
      to: null,
    },
  ];

  return (
    <div className="flex gap-4 flex-wrap mb-4">
      {/* Preset Buttons */}
      {presets.map((p) => (
        <Button
          key={p.label}
          variant="outline"
          onClick={() => setRange({ from: p.from, to: p.to })}
        >
          {p.label}
        </Button>
      ))}

      {/* Calendar Range Picker */}
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">
            <CalendarIcon className="mr-2 h-4 w-4" />
            {range.from && range.to
              ? `${range.from.toLocaleDateString()} - ${range.to.toLocaleDateString()}`
              : "Select date range"}
          </Button>
        </PopoverTrigger>

        <PopoverContent className="p-2">
          <Calendar
            mode="range"
            selected={range}
            onSelect={(value) => setRange(value)}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
