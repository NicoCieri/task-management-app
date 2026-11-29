import { Inbox } from "lucide-react";
import { Task } from "@/types";
import { TaskItem } from "./task-item";

interface TasksListProps {
  tasks: Task[];
}

export const TasksList = ({ tasks }: TasksListProps) => {
  if (tasks.length === 0) {
    return (
      <div className="bg-white mt-10 flex flex-col items-center justify-center gap-2 rounded-xl border px-4 py-12 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-muted">
          <Inbox className="size-6 text-muted-foreground" />
        </div>
        <h3 className="text-sm font-medium">No tasks yet</h3>
      </div>
    );
  }

  return (
    <div className="mt-10 gap-4 flex flex-col">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
};
