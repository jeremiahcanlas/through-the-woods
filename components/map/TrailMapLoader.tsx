"use client";

import { Skeleton } from "@chakra-ui/react";
import dynamic from "next/dynamic";
import { preconnect } from "react-dom";

import { COPY } from "@/data/copy";
import { MAPBOX_API_ORIGIN, MAPBOX_TOKEN } from "@/lib/mapbox";
import type { Trail } from "@/lib/trail";
import { MapFrame } from "./MapFrame";
import { MapNotice } from "./MapNotice";

// mapbox-gl needs `window`, so the map is only ever rendered in the browser.
const TrailMap = dynamic(
  () => import("./TrailMap").then((module) => module.TrailMap),
  { ssr: false, loading: () => <Skeleton height="full" /> }
);

export const TrailMapLoader = ({ trails }: { trails: Trail[] }) => {
  if (!MAPBOX_TOKEN) {
    return (
      <MapFrame>
        <MapNotice message={COPY.map.missingToken} />
      </MapFrame>
    );
  }

  // Opens the connection to Mapbox while the map's large JS chunk is still
  // downloading, so the style request doesn't wait on a TLS handshake.
  // mapbox-gl fetches without cookies, hence "anonymous".
  preconnect(MAPBOX_API_ORIGIN, { crossOrigin: "anonymous" });

  return (
    <MapFrame>
      <TrailMap trails={trails} />
    </MapFrame>
  );
};
