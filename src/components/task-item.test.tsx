import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Task } from "@/types";
import { TaskItem } from "./task-item";

const baseTask: Task = { id: "1", title: "Foo Bar", completed: false };

describe("TaskItem", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-06-15T12:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders only the title when there are no optional fields", () => {
    render(<TaskItem task={baseTask} onToggle={vi.fn()} />);

    expect(
      screen.getByRole("heading", { name: "Foo Bar" }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Due:|Overdue:/)).not.toBeInTheDocument();
  });

  it("renders the description", () => {
    render(
      <TaskItem
        task={{ ...baseTask, description: "Foo Baz" }}
        onToggle={vi.fn()}
      />,
    );

    expect(screen.getByText("Foo Baz")).toBeInTheDocument();
  });

  it("shows a future deadline as due", () => {
    render(
      <TaskItem
        task={{ ...baseTask, deadline: "2026-06-20T10:00:00Z" }}
        onToggle={vi.fn()}
      />,
    );

    const deadline = screen.getByText(/Due:/);
    expect(deadline).toHaveTextContent("Due: Jun 20, 2026, 10:00 AM");
    expect(deadline).not.toHaveClass("text-destructive");
  });

  it("highlights a past deadline as overdue", () => {
    render(
      <TaskItem
        task={{ ...baseTask, deadline: "2026-06-10T10:00:00Z" }}
        onToggle={vi.fn()}
      />,
    );

    const deadline = screen.getByText(/Overdue:/);
    expect(deadline).toHaveTextContent("Overdue: Jun 10, 2026, 10:00 AM");
    expect(deadline).toHaveClass("text-destructive");
  });

  it("does not mark a completed task with a past deadline as overdue", () => {
    render(
      <TaskItem
        task={{
          ...baseTask,
          completed: true,
          deadline: "2026-06-10T10:00:00Z",
        }}
        onToggle={vi.fn()}
      />,
    );

    const deadline = screen.getByText(/Due:/);
    expect(deadline).not.toHaveClass("text-destructive");
    expect(screen.queryByText(/Overdue:/)).not.toBeInTheDocument();
  });

  it("reflects the pending state in the checkbox and title", () => {
    render(<TaskItem task={baseTask} onToggle={vi.fn()} />);

    expect(screen.getByRole("checkbox")).not.toBeChecked();
    expect(screen.getByRole("heading", { name: "Foo Bar" })).not.toHaveClass(
      "line-through",
    );
  });

  it("reflects the completed state in the checkbox and title", () => {
    render(
      <TaskItem task={{ ...baseTask, completed: true }} onToggle={vi.fn()} />,
    );

    expect(screen.getByRole("checkbox")).toBeChecked();
    expect(screen.getByRole("heading", { name: "Foo Bar" })).toHaveClass(
      "line-through",
    );
  });

  it("calls onToggle with the task id when the checkbox is clicked", () => {
    const onToggle = vi.fn();
    render(<TaskItem task={baseTask} onToggle={onToggle} />);

    fireEvent.click(screen.getByRole("checkbox"));

    expect(onToggle).toHaveBeenCalledTimes(1);
    expect(onToggle).toHaveBeenCalledWith("1");
  });
});
