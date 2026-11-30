import { expect, test, type Page } from "@playwright/test";

const openAddTaskDialog = async (page: Page) => {
  const addButton = page.getByRole("button", { name: /add task/i });
  const dialog = page.getByRole("dialog", { name: "Add task" });

  await addButton.click();
  await expect(dialog).toBeVisible();

  return dialog;
};

test.describe("Task management", () => {
  test("displays the empty state initially", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByText(/no tasks yet/i)).toBeVisible();
    await expect(page.getByRole("button", { name: /add task/i })).toBeVisible();
  });

  test("should create a task and display it in the pending list", async ({
    page,
  }) => {
    await page.goto("/");

    const dialog = await openAddTaskDialog(page);

    await dialog.getByLabel("Title").fill("Send challenge");
    await dialog.getByLabel("Description").fill("Cover the form");
    await dialog.getByLabel(/deadline/i).fill("2026-11-30T11:15");
    await dialog.getByRole("button", { name: /create task/i }).click();

    await expect(dialog).not.toBeVisible();
    await expect(page.getByText("Send challenge")).toBeVisible();
    await expect(page.getByText("Cover the form")).toBeVisible();
    await expect(page.getByText(/Nov 30, 2026, 11:15 AM/)).toBeVisible();
  });

  test("should complete a task and show it in the completed tab", async ({
    page,
  }) => {
    await page.goto("/");

    const dialog = await openAddTaskDialog(page);
    await dialog.getByLabel("Title").fill("Finish me");
    await dialog.getByRole("button", { name: /create task/i }).click();
    await expect(dialog).not.toBeVisible();

    await page.getByRole("checkbox").click();
    await expect(page.getByRole("checkbox")).toBeChecked();

    await page.getByRole("tab", { name: /pending/i }).click();
    await expect(page.getByText("No pending tasks here")).toBeVisible();

    await page.getByRole("tab", { name: /completed/i }).click();
    await expect(page.getByText("Finish me")).toBeVisible();
  });

  test("should edit an existing task", async ({ page }) => {
    await page.goto("/");

    const addDialog = await openAddTaskDialog(page);
    await addDialog.getByLabel("Title").fill("Draft task");
    await addDialog.getByLabel("Description").fill("Old description");
    await addDialog.getByRole("button", { name: /create task/i }).click();
    await expect(addDialog).not.toBeVisible();

    await page.getByRole("button", { name: "Actions for Draft task" }).click();
    await page.getByRole("menuitem", { name: "Edit task" }).click();

    const editDialog = page.getByRole("dialog", { name: "Edit task" });
    await expect(editDialog).toBeVisible();
    await expect(editDialog.getByLabel("Title")).toHaveValue("Draft task");
    await expect(editDialog.getByLabel("Description")).toHaveValue(
      "Old description",
    );

    await editDialog.getByLabel("Title").fill("Final task");
    await editDialog.getByLabel("Description").fill("New description");
    await editDialog.getByRole("button", { name: /update task/i }).click();

    await expect(editDialog).not.toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Final task" }),
    ).toBeVisible();
    await expect(page.getByText("New description")).toBeVisible();
    await expect(page.getByText("Draft task")).not.toBeVisible();
    await expect(page.getByRole("tab", { name: /all/i })).toContainText("1");
  });

  test("should confirm before deleting a pending task", async ({ page }) => {
    await page.goto("/");

    const addDialog = await openAddTaskDialog(page);
    await addDialog.getByLabel("Title").fill("Pending task");
    await addDialog.getByRole("button", { name: /create task/i }).click();
    await expect(addDialog).not.toBeVisible();

    await page
      .getByRole("button", { name: "Actions for Pending task" })
      .click();
    await page.getByRole("menuitem", { name: "Delete task" }).click();

    const confirmDialog = page.getByRole("dialog", { name: "Delete task" });
    await expect(confirmDialog).toBeVisible();
    await confirmDialog.getByRole("button", { name: "Delete task" }).click();

    await expect(confirmDialog).not.toBeVisible();
    await expect(page.getByText(/no tasks yet/i)).toBeVisible();
  });

  test("should delete a completed task without confirmation", async ({
    page,
  }) => {
    await page.goto("/");

    const addDialog = await openAddTaskDialog(page);
    await addDialog.getByLabel("Title").fill("Done task");
    await addDialog.getByRole("button", { name: /create task/i }).click();
    await expect(addDialog).not.toBeVisible();

    await page.getByRole("checkbox").click();
    await page.getByRole("button", { name: "Actions for Done task" }).click();
    await page.getByRole("menuitem", { name: "Delete task" }).click();

    await expect(
      page.getByRole("dialog", { name: "Delete task" }),
    ).not.toBeVisible();
    await expect(page.getByText(/no tasks yet/i)).toBeVisible();
  });

  test("should prevent creating a task without a title", async ({ page }) => {
    await page.goto("/");

    const dialog = await openAddTaskDialog(page);
    const titleInput = dialog.getByLabel("Title");

    await dialog.getByRole("button", { name: /create task/i }).click();

    await expect(titleInput).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByText("Title is required")).toBeVisible();
    await expect(dialog).toBeVisible();
  });
});

test.describe("Task persistence", () => {
  test("keeps tasks and their status after reloading", async ({ page }) => {
    await page.goto("/");

    const dialog = await openAddTaskDialog(page);
    await dialog.getByLabel("Title").fill("Persisted task");
    await dialog.getByLabel("Description").fill("Survives a reload");
    await dialog.getByRole("button", { name: /create task/i }).click();
    await expect(dialog).not.toBeVisible();

    await page.getByRole("checkbox").click();
    await expect(page.getByRole("checkbox")).toBeChecked();

    await page.reload();

    await expect(page.getByText("Persisted task")).toBeVisible();
    await expect(page.getByText("Survives a reload")).toBeVisible();
    await expect(page.getByRole("checkbox")).toBeChecked();

    await page.getByRole("tab", { name: /completed/i }).click();
    await expect(
      page
        .getByRole("tabpanel", { name: /completed/i })
        .getByText("Persisted task"),
    ).toBeVisible();
  });

  test("does not restore deleted tasks after reloading", async ({ page }) => {
    await page.goto("/");

    const dialog = await openAddTaskDialog(page);
    await dialog.getByLabel("Title").fill("Temporary task");
    await dialog.getByRole("button", { name: /create task/i }).click();
    await expect(dialog).not.toBeVisible();

    await page.getByRole("checkbox").click();
    await page
      .getByRole("button", { name: "Actions for Temporary task" })
      .click();
    await page.getByRole("menuitem", { name: "Delete task" }).click();
    await expect(page.getByText(/no tasks yet/i)).toBeVisible();

    await page.reload();

    await expect(page.getByText(/no tasks yet/i)).toBeVisible();
    await expect(page.getByText("Temporary task")).not.toBeVisible();
  });
});
