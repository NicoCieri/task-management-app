import { describe, expect, it } from "vitest";
import { DESCRIPTION_MAX_LENGTH, TITLE_MAX_LENGTH } from "@/constants";
import { taskSchema } from "./schemas";

const validate = (values: object) => taskSchema.validate(values);

describe("taskSchema", () => {
  it("accepts a task with only a title", async () => {
    await expect(validate({ title: "Buy milk" })).resolves.toMatchObject({
      title: "Buy milk",
    });
  });

  it("accepts empty description and deadline", async () => {
    await expect(
      validate({ title: "Task", description: "", deadline: "" }),
    ).resolves.toBeTruthy();
  });

  it("trims title and description", async () => {
    await expect(
      validate({ title: "  Task  ", description: "  desc  " }),
    ).resolves.toMatchObject({ title: "Task", description: "desc" });
  });

  it("rejects an empty title", async () => {
    await expect(validate({ title: "" })).rejects.toThrow("Title is required");
  });

  it("rejects a whitespace-only title", async () => {
    await expect(validate({ title: "   " })).rejects.toThrow(
      "Title is required",
    );
  });

  it("rejects a missing title", async () => {
    await expect(validate({})).rejects.toThrow("Title is required");
  });

  it("enforces the title max length", async () => {
    await expect(
      validate({ title: "a".repeat(TITLE_MAX_LENGTH) }),
    ).resolves.toBeTruthy();
    await expect(
      validate({ title: "a".repeat(TITLE_MAX_LENGTH + 1) }),
    ).rejects.toThrow(`Maximum ${TITLE_MAX_LENGTH} characters`);
  });

  it("enforces the description max length", async () => {
    await expect(
      validate({ title: "T", description: "a".repeat(DESCRIPTION_MAX_LENGTH) }),
    ).resolves.toBeTruthy();
    await expect(
      validate({
        title: "T",
        description: "a".repeat(DESCRIPTION_MAX_LENGTH + 1),
      }),
    ).rejects.toThrow(`Maximum ${DESCRIPTION_MAX_LENGTH} characters`);
  });
});
