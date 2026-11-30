import { CalendarClock } from "lucide-react";
import { Task } from "@/types";
import { cn } from "@/lib/utils";
import { formatDeadline, isOverdue } from "@/utils/dates";
import { Checkbox } from "@/components/ui/checkbox";
import { TaskItemAction } from "./task-item-action";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
}

export const TaskItem = ({
  task,
  onToggle,
  onEdit,
  onDelete,
}: TaskItemProps) => {
  const overdue =
    !!task.deadline && !task.completed && isOverdue(task.deadline);

  return (
    <div
      key={task.id}
      className="bg-white rounded-xl p-4 border border-gray-200 flex items-center justify-between gap-4"
    >
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center">
          <Checkbox
            size="xl"
            checked={task.completed}
            onCheckedChange={() => onToggle(task.id)}
          />
        </div>
        <div className="flex flex-col gap-1">
          <h2
            className={cn("text-lg font-bold", {
              "line-through text-gray-500": task.completed,
            })}
          >
            {task.title}
          </h2>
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
      <TaskItemAction task={task} onEdit={onEdit} onDelete={onDelete} />
    </div>
  );
};
