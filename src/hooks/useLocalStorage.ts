"use client";
import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const parse = <T>(stored: string | null, fallback: T): T => {
  try {
    return stored !== null ? (JSON.parse(stored) as T) : fallback;
  } catch {
    return fallback;
  }
};

export const useLocalStorage = <T>(key: string, initialValue: T) => {
  const stored = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(key),
    () => undefined,
  );
  const isLoading = stored === undefined;
  const value = parse(stored ?? null, initialValue);

  const setValue = (next: T | ((prev: T) => T)) => {
    const resolved = next instanceof Function ? next(value) : next;
    localStorage.setItem(key, JSON.stringify(resolved));
    listeners.forEach((listener) => listener());
  };

  return [value, setValue, isLoading] as const;
};
