"use client";

import { useState } from "react";
import { Task } from "@/types";

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (task: Task) => {
    setTasks([...tasks, task]);
  };

  return { tasks, addTask };
};
