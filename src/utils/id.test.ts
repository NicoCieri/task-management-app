import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createId } from "./id";

describe("createId", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-06-15T12:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns the current timestamp in base 36", () => {
    expect(createId()).toBe("mqf5v9c0");
  });

  it("returns different ids at different times", () => {
    createId();
    vi.advanceTimersByTime(1);

    expect(createId()).toBe("mqf5v9c1");
  });
});
