import { Task } from "@/types";
import { TaskItem } from "./task-item";
import { TasksListEmpty } from "./tasks-list-empty";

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
    return <TasksListEmpty emptyMessage={emptyMessage} />;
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
