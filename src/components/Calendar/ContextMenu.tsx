import type { Lesson } from "../../types/calendar";

type Props = {
  lesson: Lesson;
  onClose: () => void;
};

export function ContextMenu({ lesson, onClose }: Props) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl p-5 w-72 border border-gray-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="font-semibold text-gray-800">Lesson Details</span>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl"
          >
            ×
          </button>
        </div>

        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex justify-between">
            <span className="text-gray-400">Student</span>
            <span className="font-medium text-gray-800">{lesson.student}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Duration</span>
            <span className="font-medium text-gray-800">
              {lesson.duration} min
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Start</span>
            <span className="font-medium text-gray-800">
              {new Date(lesson.startTime).toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
