import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DESCRIPTION_MAX_LENGTH } from "@/constants";
import { TasksForm } from "./tasks-form";

const setup = () => {
  const onSubmit = vi.fn();
  const user = userEvent.setup();
  render(<TasksForm onSubmit={onSubmit} />);
  return { onSubmit, user };
};

const submitButton = () => screen.getByRole("button", { name: "Create task" });

describe("TasksForm", () => {
  it("shows an error and does not submit without a title", async () => {
    const { onSubmit, user } = setup();

    await user.click(submitButton());

    expect(await screen.findByText("Title is required")).toBeInTheDocument();
    expect(screen.getByLabelText("Title")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("submits a task with only a title", async () => {
    const { onSubmit, user } = setup();

    await user.type(screen.getByLabelText("Title"), "Send challenge");
    await user.click(submitButton());

    expect(onSubmit).toHaveBeenCalledOnce();
    expect(onSubmit).toHaveBeenCalledWith({
      id: expect.any(String),
      title: "Send challenge",
      description: undefined,
      deadline: undefined,
      completed: false,
    });
  });

  it("submits all fields and resets the form", async () => {
    const { onSubmit, user } = setup();

    await user.type(screen.getByLabelText("Title"), "  Send challenge  ");
    await user.type(screen.getByLabelText("Description"), "Cover the form");
    await user.type(screen.getByLabelText("Deadline"), "2026-12-01T10:30");
    await user.click(submitButton());

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Send challenge",
        description: "Cover the form",
        deadline: "2026-12-01T10:30",
        completed: false,
      }),
    );
    expect(screen.getByLabelText("Title")).toHaveValue("");
    expect(screen.getByLabelText("Description")).toHaveValue("");
    expect(screen.getByLabelText("Deadline")).toHaveValue("");
  });

  it("generates a different id for each task", async () => {
    const { onSubmit, user } = setup();

    await user.type(screen.getByLabelText("Title"), "First");
    await user.click(submitButton());

    await user.type(screen.getByLabelText("Title"), "Second");
    await user.click(submitButton());

    const [[first], [second]] = onSubmit.mock.calls;
    expect(first.id).not.toEqual(second.id);
  });

  it("updates the description character counter", async () => {
    const { user } = setup();

    expect(screen.getByText(`0/${DESCRIPTION_MAX_LENGTH}`)).toBeInTheDocument();
    await user.type(screen.getByLabelText("Description"), "Hello");
    expect(screen.getByText(`5/${DESCRIPTION_MAX_LENGTH}`)).toBeInTheDocument();
  });
});
