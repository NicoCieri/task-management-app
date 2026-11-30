import { TabCountBadge } from "./tab-count-badge";
import { TasksList } from "./tasks-list";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Task } from "@/types";

interface TasksTabsProps {
  tasks: Task[];
  toggleTask: (id: string) => void;
  handleEdit?: (task: Task) => void;
  handleDelete?: (task: Task) => void;
}

export const TasksTabs = ({
  tasks,
  toggleTask,
  handleEdit,
  handleDelete,
}: TasksTabsProps) => {
  const pendingTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <Tabs
      defaultValue="all"
      className="w-full flex-1 mt-4 animate-in fade-in duration-500 ease-out motion-reduce:animate-none"
    >
      <TabsList className="bg-white w-full">
        <TabsTrigger value="all" className="group">
          All <TabCountBadge count={tasks.length} />
        </TabsTrigger>
        <TabsTrigger value="pending" className="group">
          Pending <TabCountBadge count={pendingTasks.length} />
        </TabsTrigger>
        <TabsTrigger value="completed" className="group">
          Completed <TabCountBadge count={completedTasks.length} />
        </TabsTrigger>
      </TabsList>

      <TabsContent value="all" className="flex flex-col">
        <TasksList
          tasks={tasks}
          emptyMessage="No tasks yet"
          toggleTask={toggleTask}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      </TabsContent>

      <TabsContent value="pending" className="flex flex-col">
        <TasksList
          tasks={pendingTasks}
          emptyMessage="No pending tasks here"
          toggleTask={toggleTask}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      </TabsContent>

      <TabsContent value="completed" className="flex flex-col">
        <TasksList
          tasks={completedTasks}
          emptyMessage="No completed tasks yet"
          toggleTask={toggleTask}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      </TabsContent>
    </Tabs>
  );
};
