import type { Metadata } from "next";

import { Stats } from "@/components/stats/Stats";
import { COPY } from "@/data/copy";

export const metadata: Metadata = { title: COPY.stats.title };

const StatisticsPage = () => <Stats />;

export default StatisticsPage;
