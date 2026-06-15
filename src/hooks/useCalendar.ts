import { useState } from "react";
import { addDays, startOfDay } from "../utils/time";
import type { CalendarView } from "../types/calendar";

const VIEW_DAYS: Record<CalendarView, number> = {
  day: 1,
  "3days": 3,
  week: 7,
};

export function useCalendar(initialDate: Date, view: CalendarView) {
  const [currentStart, setCurrentStart] = useState(() =>
    startOfDay(initialDate),
  );
  const daysCount = VIEW_DAYS[view];
  const navigate = (dir: 1 | -1) => {
    setCurrentStart((prev) => addDays(prev, dir * daysCount));
  };
  const days = Array.from({ length: daysCount }, (_, i) =>
    addDays(currentStart, i),
  );
  return { currentStart, days, navigate };
}
