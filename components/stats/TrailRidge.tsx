"use client";

import { Box, Flex, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import { useState } from "react";

import { COPY } from "@/data/copy";
import { formatNumber } from "@/lib/format";
import type { RidgePeak } from "@/lib/stats";
import styles from "./TrailRidge.module.css";

const RIDGE_HEIGHT = { base: "40", md: "64" };

const formatKilometres = (value: number) => `${formatNumber(value)} km`;

/** The peak's outline, left foot to summit to right foot, in km and metres. */
const toPeakPath = ({ trail, startKm }: RidgePeak, baselineM: number) => {
  const summitKm = startKm + trail.distanceKm / 2;
  const summitM = baselineM - trail.elevationM;
  const endKm = startKm + trail.distanceKm;

  // Left open: the fill closes the shape itself, and an unclosed stroke
  // doesn't draw a second line along the baseline.
  return `M ${startKm} ${baselineM} L ${summitKm} ${summitM} L ${endKm} ${baselineM}`;
};

const describePeak = ({ trail }: RidgePeak) =>
  COPY.stats.ridge.peakLabel(
    trail.title,
    formatKilometres(trail.distanceKm),
    `${formatNumber(trail.elevationM)} m`
  );

type TrailRidgeProps = {
  peaks: RidgePeak[];
  totalKm: number;
  highestElevationM: number;
};

/**
 * Every trail drawn as one peak of a mountain range, oldest first: width is
 * distance, height is elevation gain. Hovering or focusing a peak names it
 * under the range; clicking opens the trail. With nothing hovered, the
 * caption names the tallest peak.
 */
export const TrailRidge = ({
  peaks,
  totalKm,
  highestElevationM,
}: TrailRidgeProps) => {
  const [activeTrailId, setActiveTrailId] = useState<string>();
  const [firstPeak, ...otherPeaks] = peaks;

  if (!firstPeak || totalKm === 0 || highestElevationM === 0) {
    return null;
  }

  const tallestPeak = otherPeaks.reduce(
    (tallest, peak) =>
      peak.trail.elevationM > tallest.trail.elevationM ? peak : tallest,
    firstPeak
  );
  const activePeak =
    peaks.find((peak) => peak.trail.id === activeTrailId) ?? tallestPeak;

  return (
    <Box as="figure">
      <Box
        height={RIDGE_HEIGHT}
        onMouseLeave={() => setActiveTrailId(undefined)}
      >
        <svg
          className={styles.ridge}
          // One unit is a kilometre across and a metre up.
          viewBox={`0 0 ${totalKm} ${highestElevationM}`}
          preserveAspectRatio="none"
          width="100%"
          height="100%"
          role="group"
          aria-label={COPY.stats.ridge.label}
        >
          {peaks.map((peak) => (
            <NextLink
              key={peak.trail.id}
              href={`/trails/${peak.trail.id}`}
              aria-label={describePeak(peak)}
              className={styles.peakLink}
              data-active={peak === activePeak || undefined}
              onMouseEnter={() => setActiveTrailId(peak.trail.id)}
              onFocus={() => setActiveTrailId(peak.trail.id)}
            >
              <path
                className={styles.peak}
                d={toPeakPath(peak, highestElevationM)}
              />
            </NextLink>
          ))}
        </svg>
      </Box>

      <Flex
        justify="space-between"
        gap="4"
        paddingTop="2"
        borderTopWidth="1px"
        borderColor="border.emphasized"
        fontSize="sm"
        color="fg.muted"
      >
        <Text>{COPY.stats.ridge.startLabel}</Text>
        <Text color="fg" fontWeight="medium" textAlign="center">
          {describePeak(activePeak)}
        </Text>
        <Text>{formatKilometres(totalKm)}</Text>
      </Flex>
      <Text as="figcaption" marginTop="3" fontSize="sm" color="fg.muted">
        {COPY.stats.ridge.explanation}
      </Text>
    </Box>
  );
};
