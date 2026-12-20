"use client";

import { Text } from "@chakra-ui/react";

import { COPY } from "@/data/copy";
import { useSearchedTrails } from "@/lib/trailSearch";

/**
 * How many trails are shown, and for which search. A status region, so
 * screen readers announce the new count as the search changes.
 */
export const TrailSearchStatus = () => {
  const { query, trails } = useSearchedTrails();

  return (
    <Text role="status" color="fg.muted" fontSize="sm" letterSpacing="label">
      {COPY.trails.resultCount(trails.length, query)}
    </Text>
  );
};
