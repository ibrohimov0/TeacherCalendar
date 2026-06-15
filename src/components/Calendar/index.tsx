import { useCalendar } from "../../hooks/useCalendar";
import { DayColumn } from "./DayColumn";
import {
  SLOTS_PER_DAY,
  SLOT_MINUTES,
  minsToLabel,
  startOfDay,
  formatDayLabel,
  formatRangeLabel,
} from "../../utils/time";
import type { CalendarProps } from "../../types/calendar";

export function Calendar({
  view,
  startDate,
  schedule,
  lessons,
  onSlotSelect,
}: CalendarProps) {
  const { days, navigate } = useCalendar(startDate, view);
  const today = startOfDay(new Date());

  const timeLabels = Array.from({ length: SLOTS_PER_DAY }, (_, i) =>
    minsToLabel(i * SLOT_MINUTES),
  );

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-gray-50">
        <button
          onClick={() => navigate(-1)}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-200 transition-colors font-bold text-lg"
        >
          ‹
        </button>
        <div className="text-center">
          <p className="text-sm font-semibold text-gray-800">
            {formatRangeLabel(days[0], days[days.length - 1])}
          </p>
          <p className="text-xs text-gray-400">
            {view === "3days"
              ? "3-Day View"
              : view === "day"
                ? "Day View"
                : "Week View"}
          </p>
        </div>
        <button
          onClick={() => navigate(1)}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-200 transition-colors font-bold text-lg"
        >
          ›
        </button>
      </div>

      <div className="flex gap-4 px-4 py-2 text-xs text-gray-500 border-b border-gray-100">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-green-200 border border-green-300 inline-block" />{" "}
          Available
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-red-300 border border-red-400 inline-block" />{" "}
          Booked
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-gray-100 border border-gray-200 inline-block" />{" "}
          Off-hours
        </span>
      </div>

      <div className="overflow-x-auto overflow-y-auto max-h-[75vh]">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `3.5rem repeat(${days.length}, minmax(6rem, 1fr))`,
            minWidth: days.length === 7 ? "640px" : "auto",
          }}
        >
          <div className="sticky top-0 z-20 bg-white border-b border-r border-gray-100" />
          {days.map((day) => (
            <div
              key={day.toISOString()}
              className={`sticky top-0 z-20 text-center py-2 border-b border-gray-100 text-xs font-semibold ${
                day.getTime() === today.getTime()
                  ? "bg-blue-50 text-blue-600"
                  : "bg-white text-gray-600"
              }`}
            >
              {formatDayLabel(day)}
              {day.getTime() === today.getTime() && (
                <span className="block text-[10px] text-blue-400">Today</span>
              )}
            </div>
          ))}

          <div
            className="border-r border-gray-100"
            style={{
              display: "grid",
              gridTemplateRows: `repeat(${SLOTS_PER_DAY}, 1.5rem)`,
            }}
          >
            {timeLabels.map((label, i) => (
              <div
                key={i}
                className="text-[10px] text-gray-400 text-right pr-2 flex items-start justify-end pt-0.5"
              >
                {i % 2 === 0 ? label : ""}
              </div>
            ))}
          </div>

          {days.map((day) => (
            <div
              key={day.toISOString()}
              className="border-r border-gray-50 last:border-r-0"
              style={{
                display: "grid",
                gridTemplateRows: `repeat(${SLOTS_PER_DAY}, 1.5rem)`,
              }}
            >
              <DayColumn
                dayMidnight={day}
                schedule={schedule}
                lessons={lessons}
                onSlotSelect={onSlotSelect}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
