import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { formatDeadline, isOverdue } from "./dates";

describe("formatDeadline", () => {
  it("formats a string date", () => {
    expect(formatDeadline("2026-01-05T15:30:00Z")).toBe("Jan 5, 2026, 3:30 PM");
  });

  it("formats a Date instance", () => {
    expect(formatDeadline(new Date("2026-12-31T09:05:00Z"))).toBe(
      "Dec 31, 2026, 9:05 AM",
    );
  });
});

describe("isOverdue", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-06-15T12:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns true for a past date", () => {
    expect(isOverdue("2026-06-15T11:59:00Z")).toBe(true);
  });

  it("returns false for a future date", () => {
    expect(isOverdue("2026-06-15T12:01:00Z")).toBe(false);
  });

  it("accepts Date instances", () => {
    expect(isOverdue(new Date("2025-01-01T00:00:00Z"))).toBe(true);
    expect(isOverdue(new Date("2027-01-01T00:00:00Z"))).toBe(false);
  });
});
