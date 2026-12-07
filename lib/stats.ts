import { COPY } from "@/data/copy";
import { DIFFICULTIES, type Trail } from "./trail";

// Areas past this many share one "Other" bar, so the chart stays short.
const MAX_AREA_BARS = 5;

export type BarItem = { label: string; count: number };

export const RECORD_IDS = [
  "longest",
  "biggestClimb",
  "longestDay",
  "steepest",
] as const;
export type RecordId = (typeof RECORD_IDS)[number];

export type TrailRecord = { id: RecordId; trail: Trail; value: number };

/** A trail drawn as a peak on the ridgeline, placed along the total distance. */
export type RidgePeak = {
  trail: Trail;
  /** Where the peak's base starts, in km walked before this trail. */
  startKm: number;
};

const RECORD_MEASURES: Record<RecordId, (trail: Trail) => number> = {
  longest: (trail) => trail.distanceKm,
  biggestClimb: (trail) => trail.elevationM,
  longestDay: (trail) => trail.durationMinutes,
  // Metres climbed per kilometre walked.
  steepest: (trail) =>
    trail.distanceKm > 0 ? trail.elevationM / trail.distanceKm : 0,
};

const sum = (trails: Trail[], measure: (trail: Trail) => number) =>
  trails.reduce((total, trail) => total + measure(trail), 0);

/** The trail with the highest value; the first one listed wins a tie. */
const findRecord = (trails: Trail[], id: RecordId): TrailRecord | undefined => {
  const measure = RECORD_MEASURES[id];
  const [first, ...rest] = trails;

  if (!first) {
    return undefined;
  }

  const trail = rest.reduce(
    (top, candidate) => (measure(candidate) > measure(top) ? candidate : top),
    first
  );

  return { id, trail, value: measure(trail) };
};

const countByDifficulty = (trails: Trail[]): BarItem[] =>
  DIFFICULTIES.map((difficulty) => ({
    label: difficulty,
    count: trails.filter((trail) => trail.difficulty === difficulty).length,
  }));

/** Most trails first, then alphabetical; the smallest areas fold into "Other". */
const countByArea = (trails: Trail[]): BarItem[] => {
  const counts = new Map<string, number>();

  for (const trail of trails) {
    const area = trail.city.trim();
    counts.set(area, (counts.get(area) ?? 0) + 1);
  }

  const sorted = [...counts]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

  if (sorted.length <= MAX_AREA_BARS) {
    return sorted;
  }

  // One slot goes to "Other", so it never adds a bar past the limit.
  const shown = sorted.slice(0, MAX_AREA_BARS - 1);
  const otherCount = sorted
    .slice(MAX_AREA_BARS - 1)
    .reduce((total, area) => total + area.count, 0);

  return [...shown, { label: COPY.stats.otherAreas, count: otherCount }];
};

/** Oldest trail first, each starting where the previous one ended. */
const toRidgePeaks = (trails: Trail[]): RidgePeak[] => {
  const oldestFirst = [...trails].sort((a, b) =>
    a.createdAt.localeCompare(b.createdAt)
  );
  let walkedKm = 0;

  return oldestFirst.map((trail) => {
    const peak = { trail, startKm: walkedKm };
    walkedKm += trail.distanceKm;
    return peak;
  });
};

export const getTrailStats = (trails: Trail[]) => {
  const trailCount = trails.length;
  const totals = {
    distanceKm: sum(trails, (trail) => trail.distanceKm),
    elevationM: sum(trails, (trail) => trail.elevationM),
    durationMinutes: sum(trails, (trail) => trail.durationMinutes),
  };
  const averageOf = (total: number) =>
    trailCount === 0 ? 0 : total / trailCount;

  return {
    trailCount,
    areaCount: new Set(trails.map((trail) => trail.city.trim())).size,
    totals,
    averages: {
      distanceKm: averageOf(totals.distanceKm),
      elevationM: averageOf(totals.elevationM),
      durationMinutes: averageOf(totals.durationMinutes),
    },
    records: RECORD_IDS.map((id) => findRecord(trails, id)).filter(
      (record) => record !== undefined
    ),
    byDifficulty: countByDifficulty(trails),
    byArea: countByArea(trails),
    peaks: toRidgePeaks(trails),
    highestElevationM: Math.max(...trails.map((trail) => trail.elevationM), 0),
  };
};

export type TrailStats = ReturnType<typeof getTrailStats>;
