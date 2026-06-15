export type ScheduleSlot = {
  startTime: string;
  endTime: string;
};

export type Lesson = {
  id: string;
  duration: number;
  startTime: string;
  endTime: string;
  student: string;
};

export type CalendarView = "day" | "3days" | "week";

export type CalendarProps = {
  view: CalendarView;
  lessons: Lesson[];
  startDate: string;
  schedule: ScheduleSlot[];
  onSlotSelect: (slot: { startTime: Date; endTime: Date }) => void;
};
