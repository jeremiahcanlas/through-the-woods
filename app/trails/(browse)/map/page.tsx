import type { Metadata } from "next";

import { TrailMapView } from "@/components/trails/TrailMapView";
import { COPY } from "@/data/copy";

export const metadata: Metadata = { title: COPY.trails.mapTitle };

const TrailMapPage = () => <TrailMapView />;

export default TrailMapPage;
