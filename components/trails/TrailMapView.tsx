"use client";

import { Box } from "@chakra-ui/react";

import { COPY } from "@/data/copy";
import { useSearchedTrails } from "@/lib/trailSearch";
import { TrailMapLoader } from "../map/TrailMapLoader";

/** The trails page's map view: a pin for every trail matching the search. */
export const TrailMapView = () => {
  const { trails } = useSearchedTrails();

  return (
    <Box
      as="section"
      aria-label={COPY.map.label}
      width={{ base: "full", sm: "95%" }}
      height="70vh"
      // Keeps the map usable on short screens, like a phone held sideways.
      minHeight="80"
    >
      <TrailMapLoader trails={trails} />
    </Box>
  );
};
