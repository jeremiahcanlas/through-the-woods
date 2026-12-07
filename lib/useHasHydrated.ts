import { useSyncExternalStore } from "react";

const subscribeToNothing = () => () => {};

/**
 * False on the server and during hydration, true afterwards. Lets pages that
 * depend on localStorage show a placeholder instead of briefly rendering the
 * logged-out or "not found" state.
 */
export const useHasHydrated = () =>
  useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false
  );
