import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TaskDeleteConfirm } from "./task-delete-confirm";

describe("TaskDeleteConfirm", () => {
  it("shows the confirmation message", () => {
    render(<TaskDeleteConfirm onCancel={vi.fn()} onDelete={vi.fn()} />);

    expect(
      screen.getByText("Are you sure you want to delete this task?"),
    ).toBeInTheDocument();
  });

  it("calls onDelete when confirming", async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();
    const onDelete = vi.fn();
    render(<TaskDeleteConfirm onCancel={onCancel} onDelete={onDelete} />);

    await user.click(screen.getByRole("button", { name: "Delete task" }));

    expect(onDelete).toHaveBeenCalledOnce();
    expect(onCancel).not.toHaveBeenCalled();
  });

  it("calls onCancel when cancelling", async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();
    const onDelete = vi.fn();
    render(<TaskDeleteConfirm onCancel={onCancel} onDelete={onDelete} />);

    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(onCancel).toHaveBeenCalledOnce();
    expect(onDelete).not.toHaveBeenCalled();
  });
});
