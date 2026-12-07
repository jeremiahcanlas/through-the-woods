import { useEffect, useLayoutEffect, useRef } from "react";

import { useHasHydrated } from "@/lib/useHasHydrated";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
// Safari before 26.2 has no scrollend event. There, a pause this long in
// scroll events stands in for it.
const SCROLL_SETTLE_MS = 150;
// scrollLeft can be fractional on high-density screens.
const SNAP_TOLERANCE_PX = 1;

// A function rather than an inline check, which TypeScript would take to mean
// `window` can't exist where the check fails.
const supportsScrollEnd = (): boolean => "onscrollend" in window;

const getScrollBehavior = (): ScrollBehavior =>
  window.matchMedia(REDUCED_MOTION_QUERY).matches ? "instant" : "smooth";

/**
 * Makes a scroll-snap gallery of full-width slides loop endlessly, in both
 * directions.
 *
 * The gallery puts a copy of the last photo before the first and a copy of
 * the first after the last. When scrolling comes to rest on a copy, the
 * scroller jumps to the real photo; they look the same, so the jump can't be
 * seen.
 *
 * The copies are only added in the browser. The server can't set a scroll
 * position, so with the copy in front, the page would open on the last photo.
 * Once they're added, the scroller moves past the front copy before the next
 * paint.
 */
export const useLoopingGallery = (photoCount: number) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const settleTimeout = useRef<number>(undefined);
  const hasHydrated = useHasHydrated();
  const hasCopies = photoCount > 1 && hasHydrated;

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;

    if (scroller && hasCopies) {
      scroller.scrollLeft = scroller.clientWidth;
    }
  }, [hasCopies]);

  useEffect(() => () => window.clearTimeout(settleTimeout.current), []);

  const jumpOffCopy = () => {
    const scroller = scrollerRef.current;

    if (!scroller || !hasCopies) {
      return;
    }

    const slideWidth = scroller.clientWidth;
    const slideIndex = Math.round(scroller.scrollLeft / slideWidth);
    const isSettled =
      Math.abs(scroller.scrollLeft - slideIndex * slideWidth) <=
      SNAP_TOLERANCE_PX;

    if (!isSettled) {
      return;
    }

    // Slide 0 is the copy of the last photo, and slide photoCount + 1 the
    // copy of the first. The real photos are slides 1 to photoCount.
    if (slideIndex === 0) {
      scroller.scrollTo({ left: photoCount * slideWidth, behavior: "instant" });
    } else if (slideIndex === photoCount + 1) {
      scroller.scrollTo({ left: slideWidth, behavior: "instant" });
    }
  };

  const waitForScrollToSettle = () => {
    if (supportsScrollEnd()) {
      return;
    }

    window.clearTimeout(settleTimeout.current);
    settleTimeout.current = window.setTimeout(jumpOffCopy, SCROLL_SETTLE_MS);
  };

  const showAdjacentPhoto = (direction: 1 | -1) => {
    const scroller = scrollerRef.current;

    scroller?.scrollBy({
      left: direction * scroller.clientWidth,
      behavior: getScrollBehavior(),
    });
  };

  return {
    scrollerRef,
    hasCopies,
    showAdjacentPhoto,
    /** Spread onto the scroller. */
    scrollerHandlers: {
      onScroll: waitForScrollToSettle,
      onScrollEnd: jumpOffCopy,
    },
  };
};
