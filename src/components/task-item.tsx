import { CalendarClock, EllipsisVertical, Pencil } from "lucide-react";
import { Task } from "@/types";
import { cn } from "@/lib/utils";
import { formatDeadline, isOverdue } from "@/utils/dates";
import { Checkbox } from "./ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
}

export const TaskItem = ({ task, onToggle, onEdit }: TaskItemProps) => {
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
      <div>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Actions for ${task.title}`}
              >
                <EllipsisVertical className="size-4" />
              </Button>
            }
          />
          <DropdownMenuContent className="w-40" align="start">
            <DropdownMenuItem
              onClick={() => onEdit(task)}
              aria-label="Edit task"
            >
              <Pencil className="size-4" />
              Edit
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};
