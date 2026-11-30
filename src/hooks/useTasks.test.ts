import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Task } from "@/types";
import { useTasks } from "./useTasks";

const taskA: Task = { id: "a", title: "Task A", completed: false };
const taskB: Task = { id: "b", title: "Task B", completed: false };

describe("useTasks", () => {
  it("starts with an empty list", () => {
    const { result } = renderHook(() => useTasks());

    expect(result.current.tasks).toEqual([]);
  });

  it("prepends new tasks", () => {
    const { result } = renderHook(() => useTasks());

    act(() => result.current.addTask(taskA));
    act(() => result.current.addTask(taskB));

    expect(result.current.tasks).toEqual([taskB, taskA]);
  });

  it("toggles only the matching task", () => {
    const { result } = renderHook(() => useTasks());

    act(() => result.current.addTask(taskA));
    act(() => result.current.addTask(taskB));
    act(() => result.current.toggleTask("a"));

    expect(result.current.tasks).toEqual([
      taskB,
      { ...taskA, completed: true },
    ]);
  });

  it("restores the original state when toggled twice", () => {
    const { result } = renderHook(() => useTasks());

    act(() => result.current.addTask(taskA));
    act(() => result.current.toggleTask("a"));
    act(() => result.current.toggleTask("a"));

    expect(result.current.tasks).toEqual([taskA]);
  });

  it("ignores ids that do not match any task", () => {
    const { result } = renderHook(() => useTasks());

    act(() => result.current.addTask(taskA));
    act(() => result.current.toggleTask("missing"));

    expect(result.current.tasks).toEqual([taskA]);
  });

  it("edits only the matching task and keeps its position", () => {
    const { result } = renderHook(() => useTasks());
    const editedA: Task = {
      ...taskA,
      title: "Task A edited",
      description: "New description",
    };

    act(() => result.current.addTask(taskA));
    act(() => result.current.addTask(taskB));
    act(() => result.current.editTask("a", editedA));

    expect(result.current.tasks).toEqual([taskB, editedA]);
  });

  it("does not change the list when editing a missing id", () => {
    const { result } = renderHook(() => useTasks());

    act(() => result.current.addTask(taskA));
    act(() =>
      result.current.editTask("missing", { ...taskA, title: "Changed" }),
    );

    expect(result.current.tasks).toEqual([taskA]);
  });

  it("deletes only the matching task", () => {
    const { result } = renderHook(() => useTasks());

    act(() => result.current.addTask(taskA));
    act(() => result.current.addTask(taskB));
    act(() => result.current.deleteTask("a"));

    expect(result.current.tasks).toEqual([taskB]);
  });

  it("does not change the list when deleting a missing id", () => {
    const { result } = renderHook(() => useTasks());

    act(() => result.current.addTask(taskA));
    act(() => result.current.deleteTask("missing"));

    expect(result.current.tasks).toEqual([taskA]);
  });

  it("restores tasks after remounting", () => {
    const first = renderHook(() => useTasks());
    act(() => first.result.current.addTask(taskA));
    first.unmount();

    const { result } = renderHook(() => useTasks());

    expect(result.current.tasks).toEqual([taskA]);
  });
});
