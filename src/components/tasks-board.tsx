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
  const { tasks, addTask, toggleTask, editTask } = useTasks();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleSubmit = (task: Task) => {
    if (editingTask) {
      editTask(editingTask.id, task);
    } else {
      addTask(task);
    }
    setDialogOpen(false);
    setEditingTask(null);
  };

  const handleAdd = () => {
    setEditingTask(null);
    setDialogOpen(true);
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setDialogOpen(true);
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10">
      <div className="flex items-center justify-between">
        <h1 className=" text-3xl sm:text-4xl font-bold text-primary">
          to-do list
        </h1>

        <Button onClick={handleAdd} size="lg">
          <Plus /> Add task
        </Button>
      </div>

      <ResponsiveModal
        title={editingTask ? "Edit task" : "Add task"}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      >
        <TasksForm onSubmit={handleSubmit} editingTask={editingTask} />
      </ResponsiveModal>

      <TasksTabs
        tasks={tasks}
        toggleTask={toggleTask}
        handleEdit={handleEdit}
      />
    </div>
  );
};
