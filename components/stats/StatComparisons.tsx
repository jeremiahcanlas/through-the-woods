import { Text } from "@chakra-ui/react";

import { COPY } from "@/data/copy";
import { STAT_COMPARISONS } from "@/data/statComparisons";
import { formatDecimal } from "@/lib/format";
import type { TrailStats } from "@/lib/stats";

type StatComparisonsProps = {
  totals: TrailStats["totals"];
};

/** One sentence restating the totals as marathons, CN Towers and days. */
export const StatComparisons = ({ totals }: StatComparisonsProps) => (
  <Text fontSize={{ base: "lg", md: "xl" }} lineHeight="1.6" maxWidth="2xl">
    {COPY.stats.comparisons(
      formatDecimal(totals.distanceKm / STAT_COMPARISONS.marathonKm),
      formatDecimal(totals.elevationM / STAT_COMPARISONS.cnTowerM),
      formatDecimal(totals.durationMinutes / STAT_COMPARISONS.minutesPerDay)
    )}
  </Text>
);
