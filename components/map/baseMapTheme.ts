import {
  Map as MapboxMap,
  type ExpressionSpecification,
  type LayerSpecification,
  type MapStyleDataEvent,
  type PaintSpecification,
} from "mapbox-gl";

import { themeColor } from "@/theme";

/**
 * The map style lives in the site owner's Mapbox account and has its own
 * slate-blue palette. These rules recolor its base layers with the site
 * theme when the style loads, so the theme stays in one place (theme.ts).
 *
 * Rules match layers by the kind of map data they draw (their "source-layer"
 * in Mapbox's vector tiles), not by layer id, so layers added to the style
 * later are themed too. The first matching rule wins. The trail layers have
 * no source-layer, so they're never recolored.
 */

const COLORS = {
  land: themeColor("forest.950"),
  water: themeColor("night"),
  woods: themeColor("forest.900"),
  park: themeColor("forest.900"),
  snow: themeColor("gray.700"),
  builtUp: themeColor("gray.900"),
  outline: themeColor("gray.800"),
  road: themeColor("gray.700"),
  majorRoad: themeColor("gray.600"),
  roadCasing: themeColor("gray.800"),
  countryBorder: themeColor("gray.500"),
  stateBorder: themeColor("gray.600"),
  placeLabel: themeColor("gray.300"),
  natureLabel: themeColor("forest.300"),
  waterLabel: themeColor("gray.500"),
  minorLabel: themeColor("gray.400"),
};

const LANDCOVER_COLOR: ExpressionSpecification = [
  "match",
  ["get", "class"],
  "snow",
  COLORS.snow,
  COLORS.woods,
];

const LANDUSE_COLOR: ExpressionSpecification = [
  "match",
  ["get", "class"],
  ["park", "pitch", "cemetery"],
  COLORS.park,
  "glacier",
  COLORS.snow,
  ["airport", "hospital", "school", "parking", "sand"],
  COLORS.builtUp,
  COLORS.land,
];

type PaintProperty = keyof PaintSpecification;
type PaintOverride = [
  property: PaintProperty,
  value: PaintSpecification[PaintProperty],
];

/** What a rule can match on: a style layer with a vector-tile source. */
type TileLayer = {
  id: string;
  type: LayerSpecification["type"];
  sourceLayer: string;
};

type LayerRule = {
  matches: (layer: TileLayer) => boolean;
  paint: PaintOverride[];
};

const BUILT_SOURCE_LAYERS = ["building", "aeroway"];

const labelPaint = (textColor: string): PaintOverride[] => [
  ["text-color", textColor],
  // A halo in the land color keeps labels legible over roads and borders.
  ["text-halo-color", COLORS.land],
];

const LAYER_RULES: LayerRule[] = [
  {
    matches: ({ sourceLayer }) => sourceLayer === "landcover",
    paint: [["fill-color", LANDCOVER_COLOR]],
  },
  {
    // National parks and other protected areas.
    matches: ({ sourceLayer }) => sourceLayer === "landuse_overlay",
    paint: [["fill-color", COLORS.park]],
  },
  {
    matches: ({ type, sourceLayer }) =>
      sourceLayer === "landuse" && type === "fill",
    paint: [["fill-color", LANDUSE_COLOR]],
  },
  {
    matches: ({ type, sourceLayer }) =>
      sourceLayer === "landuse" && type === "line",
    paint: [["line-color", COLORS.park]],
  },
  {
    matches: ({ type, sourceLayer }) =>
      sourceLayer === "water" && type === "fill",
    paint: [["fill-color", COLORS.water]],
  },
  {
    matches: ({ type, sourceLayer }) =>
      sourceLayer === "waterway" && type === "line",
    paint: [["line-color", COLORS.water]],
  },
  {
    // Piers, dams and other man-made structures.
    matches: ({ type, sourceLayer }) =>
      sourceLayer === "structure" && type === "fill",
    paint: [["fill-color", COLORS.land]],
  },
  {
    matches: ({ type, sourceLayer }) =>
      sourceLayer === "structure" && type === "line",
    paint: [["line-color", COLORS.land]],
  },
  {
    matches: ({ type, sourceLayer }) =>
      BUILT_SOURCE_LAYERS.includes(sourceLayer) && type === "fill",
    paint: [
      ["fill-color", COLORS.builtUp],
      ["fill-outline-color", COLORS.outline],
    ],
  },
  {
    matches: ({ type, sourceLayer }) =>
      BUILT_SOURCE_LAYERS.includes(sourceLayer) && type === "line",
    paint: [["line-color", COLORS.outline]],
  },
  // Road layers are named by kind (motorway-trunk, primary, street...), and
  // each has a "-case" twin drawn underneath as its outline.
  {
    matches: ({ id, type, sourceLayer }) =>
      sourceLayer === "road" && type === "line" && id.includes("-case"),
    paint: [["line-color", COLORS.roadCasing]],
  },
  {
    matches: ({ id, type, sourceLayer }) =>
      sourceLayer === "road" &&
      type === "line" &&
      (id.includes("motorway-trunk") || id.includes("major-link")),
    paint: [["line-color", COLORS.majorRoad]],
  },
  {
    // Every other road, plus rail, ferry routes and ski lifts.
    matches: ({ type, sourceLayer }) =>
      sourceLayer === "road" && type === "line",
    paint: [["line-color", COLORS.road]],
  },
  {
    // Turning circles at the ends of streets.
    matches: ({ type, sourceLayer }) =>
      sourceLayer === "road" && type === "circle",
    paint: [["circle-color", COLORS.road]],
  },
  {
    // The "-bg" layers draw a wide glow under borders; blending it into the
    // land leaves a crisp line.
    matches: ({ id, sourceLayer }) =>
      sourceLayer === "admin" && id.endsWith("-bg"),
    paint: [["line-color", COLORS.land]],
  },
  {
    matches: ({ id, sourceLayer }) =>
      sourceLayer === "admin" && id.startsWith("admin-0"),
    paint: [["line-color", COLORS.countryBorder]],
  },
  {
    matches: ({ sourceLayer }) => sourceLayer === "admin",
    paint: [["line-color", COLORS.stateBorder]],
  },
  {
    // Countries, states, cities and neighborhoods.
    matches: ({ type, sourceLayer }) =>
      sourceLayer === "place_label" && type === "symbol",
    paint: labelPaint(COLORS.placeLabel),
  },
  {
    matches: ({ id, type, sourceLayer }) =>
      sourceLayer === "natural_label" &&
      type === "symbol" &&
      id.startsWith("water"),
    paint: labelPaint(COLORS.waterLabel),
  },
  {
    // Peaks, ranges, glaciers and parks: the places hikers look for.
    matches: ({ type, sourceLayer }) =>
      sourceLayer === "natural_label" && type === "symbol",
    paint: labelPaint(COLORS.natureLabel),
  },
  {
    // Road names, points of interest, airports and the rest.
    matches: ({ type }) => type === "symbol",
    paint: labelPaint(COLORS.minorLabel),
  },
];

const getSourceLayer = (layer: LayerSpecification): string | undefined =>
  "source-layer" in layer ? layer["source-layer"] : undefined;

const getLayerPaint = (layer: LayerSpecification): PaintOverride[] => {
  if (layer.type === "background") {
    return [["background-color", COLORS.land]];
  }

  const sourceLayer = getSourceLayer(layer);

  if (!sourceLayer) {
    return [];
  }

  const tileLayer = { id: layer.id, type: layer.type, sourceLayer };
  const rule = LAYER_RULES.find((candidate) => candidate.matches(tileLayer));

  return rule?.paint ?? [];
};

// mapbox-gl sets `target` to the map on every event, but its types leave it
// off `styledata` events.
const getEventMap = (event: object): MapboxMap | undefined =>
  "target" in event && event.target instanceof MapboxMap
    ? event.target
    : undefined;

// With reuseMaps the same map comes back on every visit to /trails, already
// themed, so each map is only recolored once.
const themedMaps = new WeakSet<MapboxMap>();

/**
 * Recolors the base map with the site theme. Use it as the map's
 * `onStyleData` handler: the first `styledata` event fires once the style's
 * layers exist but before anything is drawn, so the original colors never
 * flash on screen.
 */
export const applyBaseMapTheme = (event: MapStyleDataEvent) => {
  const map = getEventMap(event);
  const layers = map?.getStyle()?.layers;

  if (!map || themedMaps.has(map) || !layers?.length) {
    return;
  }

  for (const layer of layers) {
    for (const [property, value] of getLayerPaint(layer)) {
      map.setPaintProperty(layer.id, property, value);
    }
  }

  themedMaps.add(map);
};
