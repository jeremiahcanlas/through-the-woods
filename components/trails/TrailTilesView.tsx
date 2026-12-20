"use client";

import { SimpleGrid } from "@chakra-ui/react";

import { useSearchedTrails } from "@/lib/trailSearch";
import { TrailCard } from "../TrailCard";

/**
 * The trails page's default view: a card for every trail matching the
 * search, newest first. TrailSearchStatus says when nothing matches.
 */
export const TrailTilesView = () => {
  const { trails } = useSearchedTrails();

  return (
    <SimpleGrid columns={{ base: 1, md: 3 }} gap="4" width="full">
      {trails.map((trail, index) => (
        <TrailCard
          key={trail.id}
          trail={trail}
          // The first card's photo is the largest thing on screen when the
          // page opens (its Largest Contentful Paint).
          isAboveTheFold={index === 0}
        />
      ))}
    </SimpleGrid>
  );
};
