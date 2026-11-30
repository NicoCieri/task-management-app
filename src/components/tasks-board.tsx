"use client";

import { Button } from "@/components/ui/button";
import { TasksForm } from "@/components/tasks-form";
import { Plus } from "lucide-react";
import { useState } from "react";
import { ResponsiveModal } from "@/components/responsive-modal";
import { Task } from "@/types";
import { useTasks } from "@/hooks/useTasks";
import { toast } from "@/components/ui/toast";
import { TasksTabs } from "./tasks-tabs";
import { TaskDeleteConfirm } from "./task-delete-confirm";

export const TasksBoard = () => {
  const { tasks, addTask, toggleTask, editTask, deleteTask, isLoading } =
    useTasks();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTaskId, setDeletingTaskId] = useState<string | null>(null);

  const handleSubmit = (task: Task) => {
    if (editingTask) {
      editTask(editingTask.id, task);
      toast.add({ title: "Task updated", type: "success" });
    } else {
      addTask(task);
      toast.add({ title: "Task added", type: "success" });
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

  const removeTask = (id: string) => {
    deleteTask(id);
    toast.add({ title: "Task deleted", type: "success" });
  };

  const handleDelete = () => {
    if (deletingTaskId) {
      removeTask(deletingTaskId);
      setDeletingTaskId(null);
    }
  };

  const handleDeleteRequest = (task: Task) => {
    if (task.completed) removeTask(task.id);
    else setDeletingTaskId(task.id);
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

      {!isLoading && (
        <TasksTabs
          tasks={tasks}
          toggleTask={toggleTask}
          handleEdit={handleEdit}
          handleDelete={handleDeleteRequest}
        />
      )}

      <ResponsiveModal
        title={editingTask ? "Edit task" : "Add task"}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      >
        <TasksForm onSubmit={handleSubmit} editingTask={editingTask} />
      </ResponsiveModal>

      <ResponsiveModal
        title="Delete task"
        open={!!deletingTaskId}
        onOpenChange={() => setDeletingTaskId(null)}
      >
        <TaskDeleteConfirm
          onCancel={() => setDeletingTaskId(null)}
          onDelete={handleDelete}
        />
      </ResponsiveModal>
    </div>
  );
};
