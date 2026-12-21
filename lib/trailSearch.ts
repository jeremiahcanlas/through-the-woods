import { useSearchParams } from "next/navigation";
import { useMemo } from "react";

import type { Trail } from "./trail";
import { useTrails } from "./trailStore";

/** The URL search parameter holding the trails page's search: /trails?q=lake */
export const SEARCH_PARAM = "q";

// Lowercase without accents, so "quebec" finds "Québec": NFD splits "é" into
// "e" plus a combining accent (U+0300 to U+036F), which is then dropped.
const normalize = (text: string): string =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/** The query's words, normalized; split once per search, not per trail. */
const toSearchWords = (query: string): string[] =>
  normalize(query).split(/\s+/).filter(Boolean);

/**
 * Whether every search word appears in the trail's name or area (its
 * location or city), so "lake squamish" finds Garibaldi Lake in Squamish.
 * No words matches every trail.
 */
const matchesSearch = (trail: Trail, words: string[]): boolean => {
  const searchableText = normalize(
    `${trail.title} ${trail.location} ${trail.city}`
  );

  return words.every((word) => searchableText.includes(word));
};

/** The trails page's search, read from the URL. */
export const useTrailSearchQuery = (): string =>
  useSearchParams().get(SEARCH_PARAM) ?? "";

/** The trails that match the search in the URL, newest first. */
export const useSearchedTrails = () => {
  const trails = useTrails();
  const query = useTrailSearchQuery();
  const matchingTrails = useMemo(
    () => {
      const words = toSearchWords(query);

      return trails.filter((trail) => matchesSearch(trail, words));
    },
    [trails, query]
  );

  return { query, trails: matchingTrails };
};
