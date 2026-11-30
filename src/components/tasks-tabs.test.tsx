import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Task } from "@/types";
import { TasksTabs } from "./tasks-tabs";

const tasks: Task[] = [
  { id: "1", title: "Pending one", completed: false },
  { id: "2", title: "Pending two", completed: false },
  { id: "3", title: "Done one", completed: true },
];

describe("TasksTabs", () => {
  it("shows the count of each tab", () => {
    render(
      <TasksTabs tasks={tasks} toggleTask={vi.fn()} handleEdit={vi.fn()} />,
    );

    expect(screen.getByRole("tab", { name: /All/ })).toHaveTextContent("3");
    expect(screen.getByRole("tab", { name: /Pending/ })).toHaveTextContent("2");
    expect(screen.getByRole("tab", { name: /Completed/ })).toHaveTextContent(
      "1",
    );
  });

  it("shows all tasks by default", () => {
    render(
      <TasksTabs tasks={tasks} toggleTask={vi.fn()} handleEdit={vi.fn()} />,
    );

    expect(screen.getByRole("tab", { name: /All/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getAllByRole("heading")).toHaveLength(3);
  });

  it("filters pending tasks", async () => {
    const user = userEvent.setup();
    render(
      <TasksTabs tasks={tasks} toggleTask={vi.fn()} handleEdit={vi.fn()} />,
    );

    await user.click(screen.getByRole("tab", { name: /Pending/ }));

    expect(screen.getByRole("heading", { name: "Pending one" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Pending two" })).toBeVisible();
    expect(
      screen.queryByRole("heading", { name: "Done one" }),
    ).not.toBeInTheDocument();
  });

  it("filters completed tasks", async () => {
    const user = userEvent.setup();
    render(
      <TasksTabs tasks={tasks} toggleTask={vi.fn()} handleEdit={vi.fn()} />,
    );

    await user.click(screen.getByRole("tab", { name: /Completed/ }));

    expect(screen.getByRole("heading", { name: "Done one" })).toBeVisible();
    expect(
      screen.queryByRole("heading", { name: /Pending/ }),
    ).not.toBeInTheDocument();
  });

  it("shows a specific empty message per tab", async () => {
    const user = userEvent.setup();
    render(<TasksTabs tasks={[]} toggleTask={vi.fn()} handleEdit={vi.fn()} />);

    expect(screen.getByText("No tasks yet")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Pending/ }));
    expect(screen.getByText("No pending tasks here")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Completed/ }));
    expect(screen.getByText("No completed tasks yet")).toBeInTheDocument();
  });

  it("forwards toggles with the task id", async () => {
    const user = userEvent.setup();
    const toggleTask = vi.fn();
    render(
      <TasksTabs tasks={tasks} toggleTask={toggleTask} handleEdit={vi.fn()} />,
    );

    await user.click(screen.getAllByRole("checkbox")[2]);

    expect(toggleTask).toHaveBeenCalledWith("3");
  });

  it("forwards edits from the filtered tab", async () => {
    const user = userEvent.setup();
    const handleEdit = vi.fn();
    render(
      <TasksTabs tasks={tasks} toggleTask={vi.fn()} handleEdit={handleEdit} />,
    );

    await user.click(screen.getByRole("tab", { name: /Completed/ }));
    await user.click(
      screen.getByRole("button", { name: "Actions for Done one" }),
    );
    await user.click(
      await screen.findByRole("menuitem", { name: "Edit task" }),
    );

    expect(handleEdit).toHaveBeenCalledWith(tasks[2]);
  });
});
