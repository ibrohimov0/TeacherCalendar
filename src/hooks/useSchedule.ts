import { SLOT_MINUTES, SLOTS_PER_DAY } from "../utils/time";
import type { ScheduleSlot, Lesson } from "../types/calendar";

const SLOT_MS = SLOT_MINUTES * 60 * 1000;
const DAY_MS = SLOTS_PER_DAY * SLOT_MS;

export function computeDayData(
  dayMidnight: Date,
  schedule: ScheduleSlot[],
  lessons: Lesson[],
) {
  const dayStart = dayMidnight.getTime();
  const dayEnd = dayStart + DAY_MS;

  const available = new Set<number>();
  for (const s of schedule) {
    const sStart = new Date(s.startTime).getTime();
    const sEnd = new Date(s.endTime).getTime() + 1;

    const clippedStart = Math.max(sStart, dayStart);
    const clippedEnd = Math.min(sEnd, dayEnd);
    if (clippedStart >= clippedEnd) continue;

    const fromSlot = Math.floor((clippedStart - dayStart) / SLOT_MS);
    const toSlot = Math.ceil((clippedEnd - dayStart) / SLOT_MS);
    for (let i = fromSlot; i < toSlot; i++) available.add(i);
  }

  const lessonMap = new Map<number, Lesson & { span: number }>();
  const occupiedByLesson = new Set<number>();
  for (const lesson of lessons) {
    const lStart = new Date(lesson.startTime).getTime();
    const lEnd = new Date(lesson.endTime).getTime() + 1;

    const clippedStart = Math.max(lStart, dayStart);
    const clippedEnd = Math.min(lEnd, dayEnd);
    if (clippedStart >= clippedEnd) continue;

    const startSlot = Math.floor((clippedStart - dayStart) / SLOT_MS);
    const span = Math.ceil(lesson.duration / SLOT_MINUTES);

    lessonMap.set(startSlot, { ...lesson, span });
    for (let i = startSlot; i < startSlot + span; i++) occupiedByLesson.add(i);
  }

  return { available, lessonMap, occupiedByLesson };
}
