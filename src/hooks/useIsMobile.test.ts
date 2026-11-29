import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useIsMobile } from "./useIsMobile";

const mockMatchMedia = (initialMatches: boolean) => {
  const listeners = new Set<() => void>();
  const media = {
    matches: initialMatches,
    media: "(max-width: 767px)",
    addEventListener: vi.fn((_: string, cb: () => void) => listeners.add(cb)),
    removeEventListener: vi.fn((_: string, cb: () => void) =>
      listeners.delete(cb),
    ),
  };

  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => media),
  );

  const change = (matches: boolean) => {
    media.matches = matches;
    listeners.forEach((cb) => cb());
  };

  return { media, change };
};

describe("useIsMobile", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns true when the viewport matches the mobile query", () => {
    mockMatchMedia(true);
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(true);
  });

  it("returns false on desktop", () => {
    mockMatchMedia(false);
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);
  });

  it("queries the mobile breakpoint", () => {
    mockMatchMedia(false);
    renderHook(() => useIsMobile());
    expect(window.matchMedia).toHaveBeenCalledWith("(max-width: 767px)");
  });

  it("updates when the media query changes", () => {
    const { change } = mockMatchMedia(false);
    const { result } = renderHook(() => useIsMobile());

    act(() => change(true));
    expect(result.current).toBe(true);

    act(() => change(false));
    expect(result.current).toBe(false);
  });

  it("removes the listener on unmount", () => {
    const { media } = mockMatchMedia(false);
    const { unmount } = renderHook(() => useIsMobile());

    unmount();

    expect(media.removeEventListener).toHaveBeenCalledWith(
      "change",
      media.addEventListener.mock.calls[0][1],
    );
  });
});
