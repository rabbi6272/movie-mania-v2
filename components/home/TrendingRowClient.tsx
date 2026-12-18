"use client";
import { useState } from "react";

import { Button } from "../ui/Button";

const TIME_WINDOWS = [
  { value: "day", label: "Today" },
  { value: "week", label: "This Week" },
] as const;

type TimeWindow = (typeof TIME_WINDOWS)[number]["value"];

const ROW_CLASSES = "flex gap-3 overflow-x-auto pb-4 scrollbar-hide";

export function TrendingRowClient({
  day,
  week,
}: {
  day: React.ReactNode;
  week: React.ReactNode;
}) {
  const [timeWindow, setTimeWindow] = useState<TimeWindow>("week");

  return (
    <section className="w-full mx-auto px-4 md:px-6 mt-8 lg:mt-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[#1d1d1f] font-semibold tracking-[-0.02em] text-xl md:text-[28px] leading-[1.14] flex items-center gap-2">
          <span className="material-symbols-outlined text-[#7a7a7a]">local_fire_department</span>
          Trending Now
        </h2>
        <div className="flex items-center gap-1 bg-white border border-[#e0e0e0] rounded-full p-1">
          {TIME_WINDOWS.map((window) => (
            <Button
              key={window.value}
              onClick={() => setTimeWindow(window.value)}
              varient={timeWindow === window.value ? "primary" : "ghost"}
              size="sm"
            >
              {window.label}
            </Button>
          ))}
        </div>
      </div>

      <div className={timeWindow === "week" ? ROW_CLASSES : "hidden"}>{week}</div>
      <div className={timeWindow === "day" ? ROW_CLASSES : "hidden"}>{day}</div>
    </section>
  );
}
