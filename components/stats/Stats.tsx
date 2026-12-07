"use client";

import {
  Box,
  Container,
  Grid,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import { useMemo } from "react";

import { COPY } from "@/data/copy";
import { formatNumber, formatTotalDuration } from "@/lib/format";
import { getTrailStats } from "@/lib/stats";
import { useTrails } from "@/lib/trailStore";
import { PageContainer } from "../PageContainer";
import { BarList } from "./BarList";
import { StatComparisons } from "./StatComparisons";
import { StatSection } from "./StatSection";
import { StatTotal } from "./StatTotal";
import { TrailRecords } from "./TrailRecords";
import { TrailRidge } from "./TrailRidge";

const formatKilometres = (value: number) => `${formatNumber(value)} km`;
const formatMetres = (value: number) => `${formatNumber(value)} m`;

/**
 * The statistics page: every trail drawn as a ridgeline, the totals, the
 * totals put another way, then records and breakdowns by difficulty and area.
 */
export const Stats = () => {
  const trails = useTrails();
  const stats = useMemo(() => getTrailStats(trails), [trails]);
  const { totals } = stats;

  if (stats.trailCount === 0) {
    return (
      <PageContainer title={COPY.stats.title}>
        <Container maxWidth="6xl">
          <Text color="fg.muted">{COPY.stats.empty}</Text>
        </Container>
      </PageContainer>
    );
  }

  return (
    <PageContainer title={COPY.stats.title}>
      <Container maxWidth="6xl">
        <TrailRidge
          peaks={stats.peaks}
          totalKm={totals.distanceKm}
          highestElevationM={stats.highestElevationM}
        />

        <SimpleGrid
          columns={{ base: 2, lg: 4 }}
          gap={{ base: "8", md: "10" }}
          marginTop="14"
        >
          <StatTotal
            value={totals.distanceKm}
            format={formatKilometres}
            caption={COPY.stats.totals.distance}
          />
          <StatTotal
            value={totals.elevationM}
            format={formatMetres}
            caption={COPY.stats.totals.elevation}
          />
          <StatTotal
            value={totals.durationMinutes}
            format={formatTotalDuration}
            caption={COPY.stats.totals.duration}
          />
          <StatTotal
            value={stats.trailCount}
            format={formatNumber}
            caption={COPY.stats.totals.trails(stats.areaCount)}
          />
        </SimpleGrid>

        <Box marginTop="12">
          <StatComparisons totals={totals} />
        </Box>

        <Grid
          templateColumns={{ base: "1fr", md: "3fr 2fr" }}
          gap={{ base: "12", md: "16" }}
          marginTop="16"
        >
          <StatSection title={COPY.stats.recordsHeading}>
            <TrailRecords records={stats.records} />
          </StatSection>
          <Stack gap="12">
            <StatSection title={COPY.stats.difficultyHeading}>
              <BarList items={stats.byDifficulty} />
            </StatSection>
            <StatSection title={COPY.stats.areaHeading}>
              <BarList items={stats.byArea} />
            </StatSection>
          </Stack>
        </Grid>
      </Container>
    </PageContainer>
  );
};
