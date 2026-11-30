"use client";

import { Task } from "@/types";
import { useLocalStorage } from "./useLocalStorage";

export const useTasks = () => {
  const [tasks, setTasks, isLoading] = useLocalStorage<Task[]>("tasks", []);

  const addTask = (task: Task) => {
    setTasks((prev) => [task, ...prev]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const editTask = (id: string, task: Task) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...task } : t)));
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return { tasks, addTask, toggleTask, editTask, deleteTask, isLoading };
};
