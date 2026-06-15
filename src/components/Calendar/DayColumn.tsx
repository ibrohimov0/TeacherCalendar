import { useState, useMemo } from "react";
import { computeDayData } from "../../hooks/useSchedule";
import { SLOTS_PER_DAY, SLOT_MINUTES, minsToLabel } from "../../utils/time";
import { ContextMenu } from "./ContextMenu";
import type { ScheduleSlot, Lesson } from "../../types/calendar";

type Props = {
  dayMidnight: Date;
  schedule: ScheduleSlot[];
  lessons: Lesson[];
  onSlotSelect?: (slot: { startTime: Date; endTime: Date }) => void;
};

export function DayColumn({
  dayMidnight,
  schedule,
  lessons,
  onSlotSelect,
}: Props) {
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);

  const { available, lessonMap, occupiedByLesson } = useMemo(
    () => computeDayData(dayMidnight, schedule, lessons),
    [dayMidnight, schedule, lessons],
  );

  const cells = [];
  let slot = 0;

  while (slot < SLOTS_PER_DAY) {
    if (lessonMap.has(slot)) {
      const lesson = lessonMap.get(slot)!;
      cells.push(
        <div
          key={slot}
          style={{ gridRow: `${slot + 1} / span ${lesson.span}` }}
          className="bg-red-300 hover:bg-red-400 cursor-pointer rounded-md mx-0.5 flex flex-col p-1.5 transition-colors border border-red-400 overflow-hidden"
          onClick={() => setActiveLesson(lesson)}
        >
          <span className="text-red-900 font-semibold text-xs truncate">
            {lesson.student}
          </span>
          <span className="text-red-700 text-[10px]">{lesson.duration}m</span>
        </div>,
      );
      slot += lesson.span;
    } else if (occupiedByLesson.has(slot)) {
      slot++;
    } else if (available.has(slot)) {
      const slotStart = new Date(
        dayMidnight.getTime() + slot * SLOT_MINUTES * 60 * 1000,
      );
      const slotEnd = new Date(slotStart.getTime() + SLOT_MINUTES * 60 * 1000);
      cells.push(
        <div
          key={slot}
          style={{ gridRow: `${slot + 1} / span 1` }}
          className="bg-green-200 hover:bg-green-300 cursor-pointer rounded-md mx-0.5 transition-colors border border-green-300"
          onClick={() =>
            onSlotSelect?.({ startTime: slotStart, endTime: slotEnd })
          }
          title={minsToLabel(slot * SLOT_MINUTES)}
        />,
      );
      slot++;
    } else {
      cells.push(
        <div
          key={slot}
          style={{ gridRow: `${slot + 1} / span 1` }}
          className="bg-gray-50 mx-0.5"
        />,
      );
      slot++;
    }
  }

  return (
    <>
      <div
        style={{ gridTemplateRows: `repeat(${SLOTS_PER_DAY}, 1.5rem)` }}
        className="grid"
      >
        {cells}
      </div>

      {activeLesson && (
        <ContextMenu
          lesson={activeLesson}
          onClose={() => setActiveLesson(null)}
        />
      )}
    </>
  );
}
