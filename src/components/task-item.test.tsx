import { render, screen } from "@testing-library/react";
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
    render(<TaskItem task={baseTask} />);

    expect(
      screen.getByRole("heading", { name: "Foo Bar" }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Due:|Overdue:/)).not.toBeInTheDocument();
  });

  it("renders the description", () => {
    render(<TaskItem task={{ ...baseTask, description: "Foo Baz" }} />);

    expect(screen.getByText("Foo Baz")).toBeInTheDocument();
  });

  it("shows a future deadline as due", () => {
    render(
      <TaskItem task={{ ...baseTask, deadline: "2026-06-20T10:00:00Z" }} />,
    );

    const deadline = screen.getByText(/Due:/);
    expect(deadline).toHaveTextContent("Due: Jun 20, 2026, 10:00 AM");
    expect(deadline).not.toHaveClass("text-red-600");
  });

  it("highlights a past deadline as overdue", () => {
    render(
      <TaskItem task={{ ...baseTask, deadline: "2026-06-10T10:00:00Z" }} />,
    );

    const deadline = screen.getByText(/Overdue:/);
    expect(deadline).toHaveTextContent("Overdue: Jun 10, 2026, 10:00 AM");
    expect(deadline).toHaveClass("text-destructive");
  });
});
