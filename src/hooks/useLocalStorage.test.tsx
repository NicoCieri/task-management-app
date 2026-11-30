import { act, renderHook } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { useLocalStorage } from "./useLocalStorage";

describe("useLocalStorage", () => {
  it("returns the initial value when nothing is stored", () => {
    const { result } = renderHook(() => useLocalStorage("key", [1]));

    expect(result.current[0]).toEqual([1]);
  });

  it("reads an existing stored value", () => {
    localStorage.setItem("key", JSON.stringify([4]));

    const { result } = renderHook(() => useLocalStorage<number[]>("key", []));

    expect(result.current[0]).toEqual([4]);
  });

  it("falls back to the initial value on invalid JSON", () => {
    localStorage.setItem("key", "{invalid json");

    const { result } = renderHook(() => useLocalStorage("key", "fallback"));

    expect(result.current[0]).toBe("fallback");
  });

  it("renders the initial value on the server", () => {
    localStorage.setItem("key", JSON.stringify("stored"));

    const Value = () => <>{useLocalStorage("key", "initial")[0]}</>;

    expect(renderToString(<Value />)).toBe("initial");
  });

  it("persists updates", () => {
    const { result } = renderHook(() => useLocalStorage("count", 0));

    act(() => result.current[1]((prev) => prev + 1));
    act(() => result.current[1]((prev) => prev + 1));

    expect(result.current[0]).toBe(2);
    expect(localStorage.getItem("count")).toBe("2");
  });
});
