import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useIsMobile } from "@/hooks/useIsMobile";
import { TasksBoard } from "./tasks-board";

vi.mock("@/hooks/useIsMobile", () => ({ useIsMobile: vi.fn() }));

type User = ReturnType<typeof userEvent.setup>;

const createTask = async (user: User, title: string) => {
  await user.click(screen.getByRole("button", { name: "Add task" }));
  await user.type(await screen.findByLabelText("Title"), title);
  await user.click(screen.getByRole("button", { name: "Create task" }));
  await waitFor(() =>
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
  );
};

const openEditDialog = async (user: User, title: string) => {
  await user.click(
    screen.getByRole("button", { name: `Actions for ${title}` }),
  );
  await user.click(await screen.findByRole("menuitem", { name: "Edit task" }));
  return screen.findByRole("dialog", { name: "Edit task" });
};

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

  describe("editing tasks", () => {
    it("opens the edit modal prefilled with the task data", async () => {
      const user = userEvent.setup();
      render(<TasksBoard />);
      await createTask(user, "Original");

      const dialog = await openEditDialog(user, "Original");

      expect(within(dialog).getByLabelText("Title")).toHaveValue("Original");
      expect(
        within(dialog).getByRole("button", { name: "Update task" }),
      ).toBeInTheDocument();
    });

    it("updates the task in place without adding a new one", async () => {
      const user = userEvent.setup();
      render(<TasksBoard />);
      await createTask(user, "First");
      await createTask(user, "Original");

      const dialog = await openEditDialog(user, "Original");
      const title = within(dialog).getByLabelText("Title");
      await user.clear(title);
      await user.type(title, "Updated");
      await user.click(
        within(dialog).getByRole("button", { name: "Update task" }),
      );

      await waitFor(() =>
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
      );
      expect(
        screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent),
      ).toEqual(["Updated", "First"]);
      expect(screen.getByRole("tab", { name: /All/ })).toHaveTextContent("2");
    });

    it("keeps a completed task completed after editing it", async () => {
      const user = userEvent.setup();
      render(<TasksBoard />);
      await createTask(user, "Done task");
      await user.click(screen.getByRole("checkbox"));

      const dialog = await openEditDialog(user, "Done task");
      await user.type(within(dialog).getByLabelText("Title"), " edited");
      await user.click(
        within(dialog).getByRole("button", { name: "Update task" }),
      );
      await waitFor(() =>
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
      );

      expect(screen.getByRole("checkbox")).toBeChecked();
      expect(screen.getByRole("tab", { name: /Completed/ })).toHaveTextContent(
        "1",
      );
      expect(
        screen.getByRole("heading", { name: "Done task edited" }),
      ).toBeInTheDocument();
    });

    it("does not change the task when the edit modal is dismissed", async () => {
      const user = userEvent.setup();
      render(<TasksBoard />);
      await createTask(user, "Original");

      const dialog = await openEditDialog(user, "Original");
      await user.type(within(dialog).getByLabelText("Title"), " discarded");
      await user.keyboard("{Escape}");

      await waitFor(() =>
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
      );
      expect(
        screen.getByRole("heading", { name: "Original" }),
      ).toBeInTheDocument();
    });

    it("opens an empty add form after editing a task", async () => {
      const user = userEvent.setup();
      render(<TasksBoard />);
      await createTask(user, "Original");

      await openEditDialog(user, "Original");
      await user.keyboard("{Escape}");
      await waitFor(() =>
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
      );

      await user.click(screen.getByRole("button", { name: "Add task" }));
      const dialog = await screen.findByRole("dialog", { name: "Add task" });

      expect(within(dialog).getByLabelText("Title")).toHaveValue("");
      expect(
        within(dialog).getByRole("button", { name: "Create task" }),
      ).toBeInTheDocument();
    });
  });

  describe("deleting tasks", () => {
    const selectDelete = async (user: User, title: string) => {
      await user.click(
        screen.getByRole("button", { name: `Actions for ${title}` }),
      );
      await user.click(
        await screen.findByRole("menuitem", { name: "Delete task" }),
      );
    };

    it("asks for confirmation before deleting a pending task", async () => {
      const user = userEvent.setup();
      render(<TasksBoard />);
      await createTask(user, "Pending task");

      await selectDelete(user, "Pending task");
      const dialog = await screen.findByRole("dialog", {
        name: "Delete task",
      });
      await user.click(
        within(dialog).getByRole("button", { name: "Delete task" }),
      );

      await waitFor(() =>
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
      );
      expect(screen.getByText("No tasks yet")).toBeInTheDocument();
    });

    it("keeps the pending task when the deletion is cancelled", async () => {
      const user = userEvent.setup();
      render(<TasksBoard />);
      await createTask(user, "Pending task");

      await selectDelete(user, "Pending task");
      const dialog = await screen.findByRole("dialog", {
        name: "Delete task",
      });
      await user.click(within(dialog).getByRole("button", { name: "Cancel" }));

      await waitFor(() =>
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
      );
      expect(
        screen.getByRole("heading", { name: "Pending task" }),
      ).toBeInTheDocument();
    });

    it("keeps the pending task when the confirmation is dismissed", async () => {
      const user = userEvent.setup();
      render(<TasksBoard />);
      await createTask(user, "Pending task");

      await selectDelete(user, "Pending task");
      await screen.findByRole("dialog", { name: "Delete task" });
      await user.keyboard("{Escape}");

      await waitFor(() =>
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
      );
      expect(
        screen.getByRole("heading", { name: "Pending task" }),
      ).toBeInTheDocument();
    });

    it("deletes a completed task without asking for confirmation", async () => {
      const user = userEvent.setup();
      render(<TasksBoard />);
      await createTask(user, "Done task");
      await user.click(screen.getByRole("checkbox"));

      await selectDelete(user, "Done task");

      await waitFor(() =>
        expect(
          screen.queryByRole("heading", { name: "Done task" }),
        ).not.toBeInTheDocument(),
      );
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(screen.getByText("No tasks yet")).toBeInTheDocument();
    });

    it("deletes only the selected task", async () => {
      const user = userEvent.setup();
      render(<TasksBoard />);
      await createTask(user, "Keep me");
      await createTask(user, "Remove me");

      await selectDelete(user, "Remove me");
      const dialog = await screen.findByRole("dialog", {
        name: "Delete task",
      });
      await user.click(
        within(dialog).getByRole("button", { name: "Delete task" }),
      );

      await waitFor(() =>
        expect(
          screen.queryByRole("heading", { name: "Remove me" }),
        ).not.toBeInTheDocument(),
      );
      expect(
        screen.getByRole("heading", { name: "Keep me" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("tab", { name: /All/ })).toHaveTextContent("1");
    });
  });
});
