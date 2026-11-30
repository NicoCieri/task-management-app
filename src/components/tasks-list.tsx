import { Inbox } from "lucide-react";
import { Task } from "@/types";
import { TaskItem } from "./task-item";

interface TasksListProps {
  tasks: Task[];
  emptyMessage?: string;
  toggleTask: (id: string) => void;
  handleEdit?: (task: Task) => void;
  handleDelete?: (task: Task) => void;
}

export const TasksList = ({
  tasks,
  emptyMessage = "No tasks yet",
  toggleTask,
  handleEdit,
  handleDelete,
}: TasksListProps) => {
  if (tasks.length === 0) {
    return (
      <div className="bg-white flex flex-col items-center justify-center gap-2 rounded-xl border px-4 py-12 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-muted">
          <Inbox className="size-6 text-muted-foreground" />
        </div>
        <h3 className="text-sm font-medium">{emptyMessage}</h3>
      </div>
    );
  }

  return (
    <div className="gap-2 flex flex-col">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={toggleTask}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
};
