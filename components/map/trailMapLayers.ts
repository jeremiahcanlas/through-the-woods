import type { LayerProps } from "react-map-gl/mapbox";

import { themeColor } from "@/theme";

export const TRAILS_SOURCE_ID = "trails";
export const UNCLUSTERED_POINT_LAYER_ID = "unclustered-point";

const POINT_RADIUS = 6;
const POINT_STROKE_WIDTH = 1.5;
// Wide enough to circle the pin with a gap between them.
const SELECTED_RING_RADIUS = 11;
const SELECTED_RING_WIDTH = 2;
const SELECTED_RING_COLOR = themeColor("forest.300");
const CLUSTER_COUNT_SIZE = 12;

// Cluster circles grow with the number of trails they hold:
// 20px below 100 trails, 30px below 750, 40px beyond.
const CLUSTER_RADIUS_STEPS = [20, 100, 30, 750, 40];

// A font stack the map style already uses for its labels. Without one, Mapbox
// falls back to Open Sans, which the style never loads, so the cluster counts
// would cost an extra font download.
const CLUSTER_COUNT_FONT = ["DIN Pro Bold", "Arial Unicode MS Bold"];

export const clusterLayer: LayerProps = {
  id: "clusters",
  type: "circle",
  source: TRAILS_SOURCE_ID,
  filter: ["has", "point_count"],
  paint: {
    "circle-color": themeColor("forest.800"),
    "circle-radius": ["step", ["get", "point_count"], ...CLUSTER_RADIUS_STEPS],
    "circle-stroke-width": POINT_STROKE_WIDTH,
    "circle-stroke-color": themeColor("forest.400"),
  },
};

export const clusterCountLayer: LayerProps = {
  id: "cluster-count",
  type: "symbol",
  source: TRAILS_SOURCE_ID,
  filter: ["has", "point_count"],
  layout: {
    "text-field": "{point_count_abbreviated}",
    "text-font": CLUSTER_COUNT_FONT,
    "text-size": CLUSTER_COUNT_SIZE,
  },
  paint: {
    "text-color": themeColor("forest.50"),
  },
};

export const unclusteredPointLayer: LayerProps = {
  id: UNCLUSTERED_POINT_LAYER_ID,
  type: "circle",
  source: TRAILS_SOURCE_ID,
  filter: ["!", ["has", "point_count"]],
  paint: {
    "circle-color": themeColor("forest.400"),
    "circle-radius": POINT_RADIUS,
    "circle-stroke-width": POINT_STROKE_WIDTH,
    "circle-stroke-color": themeColor("forest.100"),
  },
};

/**
 * A ring around the pin whose popup is open. The filter matches only that
 * trail's pin, or nothing when no trail is selected.
 */
export const getSelectedPointLayer = (
  trailId: string | undefined
): LayerProps => ({
  id: "selected-point",
  type: "circle",
  source: TRAILS_SOURCE_ID,
  filter: ["==", ["get", "id"], trailId ?? ""],
  paint: {
    "circle-opacity": 0,
    "circle-radius": SELECTED_RING_RADIUS,
    "circle-stroke-width": SELECTED_RING_WIDTH,
    "circle-stroke-color": SELECTED_RING_COLOR,
  },
});
