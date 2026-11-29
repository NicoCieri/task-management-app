import { CalendarClock } from "lucide-react";
import { Task } from "@/types";
import { cn } from "@/lib/utils";
import { formatDeadline, isOverdue } from "@/utils/dates";

interface TaskItemProps {
  task: Task;
}

export const TaskItem = ({ task }: TaskItemProps) => {
  const overdue =
    !!task.deadline && !task.completed && isOverdue(task.deadline);

  return (
    <div
      key={task.id}
      className="bg-white rounded-xl p-4 border border-gray-200 flex items-center gap-4"
    >
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-bold">{task.title}</h2>
        {task.description && (
          <p className="text-sm text-gray-500">{task.description}</p>
        )}
        {task.deadline && (
          <p
            className={cn(
              "flex items-center gap-1 text-sm",
              overdue ? "font-medium text-destructive" : "text-gray-500",
            )}
          >
            <CalendarClock className="size-4" />
            {overdue ? "Overdue: " : "Due: "}
            {formatDeadline(task.deadline)}
          </p>
        )}
      </div>
    </div>
  );
};
