"use client";

import { Box } from "@chakra-ui/react";
import type { FeatureCollection, Point } from "geojson";
import "mapbox-gl/dist/mapbox-gl.css";
import { useEffect, useMemo, useRef, useState } from "react";
import Map, {
  Layer,
  Source,
  type MapMouseEvent,
  type MapRef,
} from "react-map-gl/mapbox";

import { COPY } from "@/data/copy";
import { getBounds } from "@/lib/geo";
import { MAP_STYLE_URL, MAPBOX_TOKEN } from "@/lib/mapbox";
import { isMapped, type MappedTrail, type Trail } from "@/lib/trail";
import { applyBaseMapTheme } from "./baseMapTheme";
import { MapNotice } from "./MapNotice";
import styles from "./TrailMap.module.css";
import {
  clusterCountLayer,
  clusterLayer,
  getSelectedPointLayer,
  TRAILS_SOURCE_ID,
  UNCLUSTERED_POINT_LAYER_ID,
  unclusteredPointLayer,
} from "./trailMapLayers";
import { TrailPopup } from "./TrailPopup";

const MAP_SIZE = { width: "100%", height: "100%" };
const INTERACTIVE_LAYER_IDS = [UNCLUSTERED_POINT_LAYER_ID];
const CLUSTER_MAX_ZOOM = 14;
const CLUSTER_RADIUS = 50;
const FIT_BOUNDS_OPTIONS = { padding: 60, maxZoom: 10 };

// mapbox-gl v3 draws with WebGL2 and throws on creation without it (GPU
// blocklisted, hardened privacy settings, some remote desktops).
const supportsWebGl2 = (): boolean => {
  try {
    const context = document.createElement("canvas").getContext("webgl2");
    // Free the probe context right away; browsers cap how many can exist.
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    return context !== null;
  } catch {
    return false;
  }
};

type TrailFeatureProperties = { id: string };

const toFeatureCollection = (
  trails: MappedTrail[]
): FeatureCollection<Point, TrailFeatureProperties> => ({
  type: "FeatureCollection",
  features: trails.map((trail) => ({
    type: "Feature",
    properties: { id: trail.id },
    geometry: { type: "Point", coordinates: trail.coordinates },
  })),
});

const getTrailIdAt = (event: MapMouseEvent): string | undefined => {
  const id = event.features?.[0]?.properties?.id;

  return typeof id === "string" ? id : undefined;
};

type TrailMapProps = { trails: Trail[] };

export const TrailMap = ({ trails }: TrailMapProps) => {
  // This module only loads in the browser (see TrailMapLoader), so the
  // check can run during the first render.
  const [canDrawMap] = useState(supportsWebGl2);
  const [selectedTrailId, setSelectedTrailId] = useState<string>();
  const [cursor, setCursor] = useState<string>();
  const mapRef = useRef<MapRef>(null);

  const mappedTrails = useMemo(() => trails.filter(isMapped), [trails]);
  const featureCollection = useMemo(
    () => toFeatureCollection(mappedTrails),
    [mappedTrails]
  );
  const bounds = useMemo(
    () => getBounds(mappedTrails.map((trail) => trail.coordinates)),
    [mappedTrails]
  );
  // initialViewState only sets the first view. When the trails change, as
  // they do with a search, this moves the camera to the ones now shown.
  useEffect(() => {
    if (bounds) {
      mapRef.current?.fitBounds(bounds, FIT_BOUNDS_OPTIONS);
    }
  }, [bounds]);

  const selectedTrail = mappedTrails.find(
    (trail) => trail.id === selectedTrailId
  );

  if (!canDrawMap) {
    return <MapNotice message={COPY.map.webGlUnavailable} />;
  }

  const showTrailAt = (event: MapMouseEvent) => {
    setCursor("pointer");
    setSelectedTrailId(getTrailIdAt(event));
  };

  return (
    <Box className={styles.map} height="full">
      <Map
        ref={mapRef}
        // Keeps the map alive after leaving /trails/map and moves it into the
        // new page on return. Coming back then skips rebuilding the WebGL context
        // and reloading the style and fonts, and doesn't start another billed
        // Mapbox map session. The camera still refits to the current trails.
        reuseMaps
        // Mapbox's font server merges each label font with its fallback, so a
        // stack is one download instead of one per font (5 requests, not 8).
        fontstackCompositing="server"
        // Skips collecting load timings and posting them to Mapbox.
        performanceMetricsCollection={false}
        mapboxAccessToken={MAPBOX_TOKEN}
        mapStyle={MAP_STYLE_URL}
        initialViewState={{ bounds, fitBoundsOptions: FIT_BOUNDS_OPTIONS }}
        interactiveLayerIds={INTERACTIVE_LAYER_IDS}
        cursor={cursor}
        onMouseEnter={showTrailAt}
        onMouseLeave={() => setCursor(undefined)}
        // Clicking empty map space has no feature, which clears the popup.
        onClick={(event) => setSelectedTrailId(getTrailIdAt(event))}
        style={MAP_SIZE}
        // Recolors the base map before its first frame is drawn.
        onStyleData={applyBaseMapTheme}
      >
        <Source
          id={TRAILS_SOURCE_ID}
          type="geojson"
          data={featureCollection}
          cluster
          clusterMaxZoom={CLUSTER_MAX_ZOOM}
          clusterRadius={CLUSTER_RADIUS}
        >
          <Layer {...clusterLayer} />
          <Layer {...clusterCountLayer} />
          <Layer {...unclusteredPointLayer} />
          <Layer {...getSelectedPointLayer(selectedTrail?.id)} />
        </Source>

        {selectedTrail && <TrailPopup trail={selectedTrail} />}
      </Map>
    </Box>
  );
};
