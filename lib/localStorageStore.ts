import { useSyncExternalStore } from "react";

type Listener = () => void;

/**
 * A tiny store backed by one localStorage key, read through
 * useSyncExternalStore. The server (and the first client render during
 * hydration) always sees `fallback`, so markup never mismatches; the stored
 * value appears right after hydration. Other tabs stay in sync through the
 * `storage` event, which only fires for changes made in another tab.
 */
export const createLocalStorageStore = <Value>(
  key: string,
  fallback: Value,
  parse: (stored: unknown) => Value | undefined
) => {
  const listeners = new Set<Listener>();

  // useSyncExternalStore needs the same object back until the value changes,
  // so the parsed value is cached against the raw string it came from.
  let cachedRaw: string | null = null;
  let cachedValue = fallback;

  const parseRaw = (raw: string): Value => {
    try {
      return parse(JSON.parse(raw)) ?? fallback;
    } catch {
      return fallback;
    }
  };

  const read = (): Value => {
    const raw = window.localStorage.getItem(key);

    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedValue = raw === null ? fallback : parseRaw(raw);
    }

    return cachedValue;
  };

  const notify = () => listeners.forEach((listener) => listener());

  /**
   * Returns false when the browser refuses the write: storage is full, or
   * turned off (some private modes allow reads but throw on every write).
   */
  const write = (value: Value): boolean => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      return false;
    }

    notify();
    return true;
  };

  const clear = () => {
    window.localStorage.removeItem(key);
    notify();
  };

  // A null key means another tab called localStorage.clear().
  const onStorage = (event: StorageEvent) => {
    if (event.key === key || event.key === null) {
      notify();
    }
  };

  // One window listener per store, however many components subscribe: it is
  // added with the first subscriber and removed with the last.
  const subscribe = (listener: Listener) => {
    if (listeners.size === 0) {
      window.addEventListener("storage", onStorage);
    }
    listeners.add(listener);

    return () => {
      listeners.delete(listener);

      if (listeners.size === 0) {
        window.removeEventListener("storage", onStorage);
      }
    };
  };

  const getServerSnapshot = () => fallback;

  const useValue = () => useSyncExternalStore(subscribe, read, getServerSnapshot);

  return { read, write, clear, useValue };
};
