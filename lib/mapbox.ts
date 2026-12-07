import { COPY } from "@/data/copy";
import { isCoordinates, type Coordinates } from "./geo";
import { isOneOf, isRecord } from "./guards";

export const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

/** Serves the map style, fonts, tiles and search. */
export const MAPBOX_API_ORIGIN = "https://api.mapbox.com";

/** Custom style that lives in the site owner's Mapbox account. */
export const MAP_STYLE_URL =
  "mapbox://styles/jeremiahcanlas/ckz3e4kw4002214p35infkp6f";

// The Search Box API, unlike the Geocoding API, knows points of interest such
// as parks, lakes and trailheads.
const SEARCH_URL = `${MAPBOX_API_ORIGIN}/search/searchbox/v1/forward`;

// Anything coarser (district, region, country) would put the pin far from the
// trail, so those matches count as "not found".
const PRECISE_FEATURE_TYPES = [
  "poi",
  "address",
  "street",
  "neighborhood",
  "locality",
  "place",
  "postcode",
] as const;

export type MapPlacement = {
  coordinates: Coordinates;
  /** Where the pin landed, e.g. "Joffre Lakes Park, Duffey, V0N 2K0, Canada". */
  label: string;
};

const readFirstPlacement = (body: unknown): MapPlacement | undefined => {
  if (!isRecord(body) || !Array.isArray(body.features)) {
    return undefined;
  }

  const [firstFeature] = body.features;

  if (
    !isRecord(firstFeature) ||
    !isRecord(firstFeature.geometry) ||
    !isRecord(firstFeature.properties)
  ) {
    return undefined;
  }

  const { coordinates } = firstFeature.geometry;
  const { feature_type, name, place_formatted } = firstFeature.properties;

  if (
    !isCoordinates(coordinates) ||
    !isOneOf(PRECISE_FEATURE_TYPES, feature_type)
  ) {
    return undefined;
  }

  const label = [name, place_formatted]
    .filter((part) => typeof part === "string" && part !== "")
    .join(", ");

  return { coordinates, label };
};

/**
 * Finds where a trail is. The area (city) is added to the query because a
 * bare place name often matches somewhere else: "Diamond Head Trailhead,
 * Garibaldi Provincial Park" alone lands on Vancouver Island, and with
 * "Squamish" added it lands in the park. That's also why the form asks for
 * the area separately rather than reading it from the search result.
 */
export const findTrailPlacement = async (
  location: string,
  city: string
): Promise<MapPlacement | undefined> => {
  if (!MAPBOX_TOKEN) {
    return undefined;
  }

  const url = new URL(SEARCH_URL);
  url.searchParams.set("q", `${location}, ${city}`);
  url.searchParams.set("limit", "1");
  url.searchParams.set("access_token", MAPBOX_TOKEN);

  try {
    const response = await fetch(url);

    return response.ok ? readFirstPlacement(await response.json()) : undefined;
  } catch {
    // Offline or blocked: the trail still saves, just without a pin.
    return undefined;
  }
};

/**
 * The save toast's description: where the pin landed (so a wrong match is
 * easy to spot), or why the trail has no pin.
 */
export const describePlacement = (
  placement: MapPlacement | undefined
): string => {
  if (placement) {
    return COPY.form.pinnedAt(placement.label);
  }

  return MAPBOX_TOKEN
    ? COPY.form.notMapped.notFound
    : COPY.form.notMapped.missingToken;
};
