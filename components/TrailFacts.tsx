import { Box, Flex, Link } from "@chakra-ui/react";
import { LuArrowUpRight } from "react-icons/lu";

import { COPY } from "@/data/copy";
import { formatDuration, formatNumber } from "@/lib/format";
import { MAX_RATING, type Trail } from "@/lib/trail";

type TrailFactsProps = {
  trail: Trail;
};

/**
 * The trail's figures as a plain list of label and value rows, with a link
 * to its AllTrails recording when it has one.
 */
export const TrailFacts = ({ trail }: TrailFactsProps) => {
  const facts = [
    {
      label: COPY.trail.facts.distance,
      value: `${formatNumber(trail.distanceKm)} km`,
    },
    {
      label: COPY.trail.facts.elevationGain,
      value: `${formatNumber(trail.elevationM)} m`,
    },
    {
      label: COPY.trail.facts.duration,
      value: formatDuration(trail.durationMinutes),
    },
    { label: COPY.trail.facts.routeType, value: trail.routeType },
    { label: COPY.trail.facts.difficulty, value: trail.difficulty },
    {
      label: COPY.trail.facts.rating,
      value: COPY.trail.ratingValue(trail.rating, MAX_RATING),
    },
  ];

  return (
    <Box as="dl">
      {facts.map((fact) => (
        <Flex
          key={fact.label}
          justify="space-between"
          gap="4"
          paddingY="3"
          borderBottomWidth="1px"
          borderColor="border.muted"
        >
          <Box as="dt" color="fg.muted">
            {fact.label}
          </Box>
          <Box as="dd" textAlign="end" fontVariantNumeric="tabular-nums">
            {fact.value}
          </Box>
        </Flex>
      ))}

      {trail.allTrailsUrl && (
        <Flex justify="space-between" gap="4" paddingY="3">
          <Box as="dt" color="fg.muted">
            {COPY.trail.facts.recording}
          </Box>
          <Box as="dd">
            <Link
              href={trail.allTrailsUrl}
              target="_blank"
              rel="noopener noreferrer"
              color="forest.300"
              gap="0.5"
              textUnderlineOffset="3px"
            >
              {COPY.trail.viewOnAllTrails}
              {/* Marks the link as leaving the site. */}
              <LuArrowUpRight aria-hidden />
            </Link>
          </Box>
        </Flex>
      )}
    </Box>
  );
};
