import { useEffect, useState } from "react";

const DEFAULT_DURATION_MS = 1500;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const easeOutCubic = (progress: number) => 1 - (1 - progress) ** 3;

/** Animates from 0 up to `target`, jumping straight there for reduced motion. */
export const useCountUp = (
  target: number,
  durationMs = DEFAULT_DURATION_MS
): number => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    const animationMs = prefersReducedMotion ? 0 : durationMs;
    let startTime: number | undefined;
    let frameId = 0;

    const tick = (now: number) => {
      startTime ??= now;
      const progress =
        animationMs === 0 ? 1 : Math.min((now - startTime) / animationMs, 1);

      setValue(target * easeOutCubic(progress));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [target, durationMs]);

  return value;
};
