"use client";

import { Button } from "@/components/ui/button";
import { TasksForm } from "@/components/tasks-form";
import { Plus } from "lucide-react";
import { useState } from "react";
import { ResponsiveModal } from "@/components/responsive-modal";
import { Task } from "@/types";
import { useTasks } from "@/hooks/useTasks";
import { TasksTabs } from "./tasks-tabs";

export const TasksBoard = () => {
  const { tasks, addTask, toggleTask } = useTasks();
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleSubmit = (task: Task) => {
    addTask(task);
    setDialogOpen(false);
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10">
      <div className="flex items-center justify-between">
        <h1 className=" text-3xl sm:text-4xl font-bold text-primary">
          to-do list
        </h1>

        <Button onClick={() => setDialogOpen(true)} size="lg">
          <Plus /> Add task
        </Button>
      </div>

      <ResponsiveModal
        title="Add task"
        description="Add a new task to your to-do list"
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      >
        <TasksForm onSubmit={handleSubmit} />
      </ResponsiveModal>

      <TasksTabs tasks={tasks} toggleTask={toggleTask} />
    </div>
  );
};
