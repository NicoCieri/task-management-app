import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Task } from "@/types";
import { TasksList } from "./tasks-list";

const tasks: Task[] = [
  { id: "1", title: "First", completed: false },
  { id: "2", title: "Second", completed: true },
];

describe("TasksList", () => {
  it("shows the default empty message", () => {
    render(<TasksList tasks={[]} toggleTask={vi.fn()} handleEdit={vi.fn()} />);

    expect(screen.getByText("No tasks yet")).toBeInTheDocument();
  });

  it("shows a custom empty message", () => {
    render(
      <TasksList
        tasks={[]}
        emptyMessage="Nothing here"
        toggleTask={vi.fn()}
        handleEdit={vi.fn()}
      />,
    );

    expect(screen.getByText("Nothing here")).toBeInTheDocument();
  });

  it("renders one item per task", () => {
    render(
      <TasksList tasks={tasks} toggleTask={vi.fn()} handleEdit={vi.fn()} />,
    );

    expect(screen.getAllByRole("checkbox")).toHaveLength(2);
    expect(screen.getByRole("heading", { name: "First" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Second" })).toBeInTheDocument();
    expect(screen.queryByText("No tasks yet")).not.toBeInTheDocument();
  });

  it("forwards edits with the selected task", async () => {
    const user = userEvent.setup();
    const handleEdit = vi.fn();
    render(
      <TasksList tasks={tasks} toggleTask={vi.fn()} handleEdit={handleEdit} />,
    );

    await user.click(
      screen.getByRole("button", { name: "Actions for Second" }),
    );
    await user.click(
      await screen.findByRole("menuitem", { name: "Edit task" }),
    );

    expect(handleEdit).toHaveBeenCalledWith(tasks[1]);
  });
});
