import { useState } from "react";
import { Calendar } from "./components/Calendar";
import type { CalendarView } from "./types/calendar";
import { SAMPLE_SCHEDULE, SAMPLE_LESSONS } from "./data/sample";

export default function App() {
  const [view, setView] = useState<CalendarView>("week");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Teacher Schedule
            </h1>
            <p className="text-sm text-gray-500">Click green slots to book</p>
          </div>
          <div className="flex gap-1 bg-white rounded-xl p-1 shadow-sm border border-gray-200">
            {(["day", "3days", "week"] as CalendarView[]).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  view === v
                    ? "bg-blue-600 text-white"
                    : "text-gray-500 hover:bg-gray-100"
                }`}
              >
                {v === "3days"
                  ? "3 Days"
                  : v.charAt(0).toUpperCase() + v.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <Calendar
          view={view}
          startDate={new Date("2025-08-23")}
          schedule={SAMPLE_SCHEDULE}
          lessons={SAMPLE_LESSONS}
          onSlotSelect={(slot) =>
            alert(`Selected: ${slot.startTime.toLocaleTimeString()}`)
          }
        />
      </div>
    </div>
  );
}
