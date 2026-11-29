import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useIsMobile } from "@/hooks/useIsMobile";
import { TasksBoard } from "./tasks-board";

vi.mock("@/hooks/useIsMobile", () => ({ useIsMobile: vi.fn() }));

describe("TasksBoard", () => {
  beforeEach(() => {
    vi.mocked(useIsMobile).mockReturnValue(false);
  });

  it("shows the empty state initially", () => {
    render(<TasksBoard />);

    expect(screen.getByText("No tasks yet")).toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens the modal when clicking Add task button", async () => {
    const user = userEvent.setup();
    render(<TasksBoard />);

    await user.click(screen.getByRole("button", { name: "Add task" }));

    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(screen.getByLabelText("Title")).toBeInTheDocument();
  });

  it("adds tasks to the list and closes the modal", async () => {
    const user = userEvent.setup();
    render(<TasksBoard />);

    await user.click(screen.getByRole("button", { name: "Add task" }));
    await user.type(await screen.findByLabelText("Title"), "First task");
    await user.click(screen.getByRole("button", { name: "Create task" }));

    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
    );

    expect(
      screen.getByRole("heading", { name: "First task" }),
    ).toBeInTheDocument();
    expect(screen.queryByText("No tasks yet")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Add task" }));
    await user.type(await screen.findByLabelText("Title"), "Second task");
    await user.click(screen.getByRole("button", { name: "Create task" }));

    await waitFor(() =>
      expect(
        screen.getByRole("heading", { name: "Second task" }),
      ).toBeInTheDocument(),
    );
    expect(
      screen.getByRole("heading", { name: "First task" }),
    ).toBeInTheDocument();
  });

  it("moves a task between pending and completed when toggled", async () => {
    const user = userEvent.setup();
    render(<TasksBoard />);

    await user.click(screen.getByRole("button", { name: "Add task" }));
    await user.type(await screen.findByLabelText("Title"), "Toggle me");
    await user.click(screen.getByRole("button", { name: "Create task" }));
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
    );

    const pendingTab = screen.getByRole("tab", { name: /Pending/ });
    const completedTab = screen.getByRole("tab", { name: /Completed/ });
    expect(pendingTab).toHaveTextContent("1");
    expect(completedTab).toHaveTextContent("0");

    await user.click(screen.getByRole("checkbox"));

    expect(pendingTab).toHaveTextContent("0");
    expect(completedTab).toHaveTextContent("1");

    await user.click(completedTab);
    expect(
      screen.getByRole("heading", { name: "Toggle me" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("checkbox"));

    expect(screen.getByText("No completed tasks yet")).toBeInTheDocument();
    expect(pendingTab).toHaveTextContent("1");
  });

  it("does not add a task when the modal is dismissed", async () => {
    const user = userEvent.setup();
    render(<TasksBoard />);

    await user.click(screen.getByRole("button", { name: "Add task" }));
    await user.type(await screen.findByLabelText("Title"), "Discarded");
    await user.keyboard("{Escape}");

    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
    );
    expect(screen.getByText("No tasks yet")).toBeInTheDocument();
  });

  it("keeps the modal open when the form is invalid", async () => {
    const user = userEvent.setup();
    render(<TasksBoard />);

    await user.click(screen.getByRole("button", { name: "Add task" }));
    await user.click(
      await screen.findByRole("button", { name: "Create task" }),
    );

    expect(await screen.findByText("Title is required")).toBeInTheDocument();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("No tasks yet")).toBeInTheDocument();
  });
});
