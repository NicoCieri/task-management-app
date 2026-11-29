import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Task } from "@/types";
import { TasksList } from "./tasks-list";

const tasks: Task[] = [
  { id: "1", title: "First", completed: false },
  { id: "2", title: "Second", completed: true },
];

describe("TasksList", () => {
  it("shows the default empty message", () => {
    render(<TasksList tasks={[]} toggleTask={vi.fn()} />);

    expect(screen.getByText("No tasks yet")).toBeInTheDocument();
  });

  it("shows a custom empty message", () => {
    render(
      <TasksList tasks={[]} emptyMessage="Nothing here" toggleTask={vi.fn()} />,
    );

    expect(screen.getByText("Nothing here")).toBeInTheDocument();
  });

  it("renders one item per task", () => {
    render(<TasksList tasks={tasks} toggleTask={vi.fn()} />);

    expect(screen.getAllByRole("checkbox")).toHaveLength(2);
    expect(screen.getByRole("heading", { name: "First" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Second" })).toBeInTheDocument();
    expect(screen.queryByText("No tasks yet")).not.toBeInTheDocument();
  });
});
