import type { Metadata } from "next";

import { TrailTilesView } from "@/components/trails/TrailTilesView";
import { COPY } from "@/data/copy";

export const metadata: Metadata = { title: COPY.trails.title };

const TrailsPage = () => <TrailTilesView />;

export default TrailsPage;
