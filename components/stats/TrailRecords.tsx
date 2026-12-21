import { Box, Flex, Link, List, Text } from "@chakra-ui/react";
import NextLink from "next/link";

import { COPY } from "@/data/copy";
import {
  formatKilometres,
  formatMetres,
  formatNumber,
  formatShortDuration,
} from "@/lib/format";
import { ROUTES } from "@/lib/routes";
import type { RecordId, TrailRecord } from "@/lib/stats";

const RECORD_FORMATS: Record<RecordId, (value: number) => string> = {
  longest: formatKilometres,
  biggestClimb: formatMetres,
  longestDay: formatShortDuration,
  steepest: (metresPerKm) => `${formatNumber(metresPerKm)} m/km`,
};

type TrailRecordsProps = {
  records: TrailRecord[];
};

/** The trail that tops each measure, set like a guidebook's contents. */
export const TrailRecords = ({ records }: TrailRecordsProps) => (
  <List.Root listStyle="none" gap="5">
    {records.map(({ id, trail, value }) => (
      <List.Item key={id} display="block">
        <Text fontSize="sm" color="fg.muted">
          {COPY.stats.records[id]}
        </Text>
        <Flex align="baseline" gap="2">
          <Link
            asChild
            fontSize="lg"
            fontWeight="medium"
            transition="color {durations.moderate}"
            _hover={{ color: "forest.300" }}
          >
            <NextLink href={ROUTES.trail(trail.id)}>{trail.title}</NextLink>
          </Link>
          {/* A dotted leader joining the trail to its figure. */}
          <Box
            flex="1"
            borderBottomWidth="2px"
            borderBottomStyle="dotted"
            borderColor="border.emphasized"
            aria-hidden
          />
          <Text fontSize="lg" fontVariantNumeric="tabular-nums">
            {RECORD_FORMATS[id](value)}
          </Text>
        </Flex>
      </List.Item>
    ))}
  </List.Root>
);
