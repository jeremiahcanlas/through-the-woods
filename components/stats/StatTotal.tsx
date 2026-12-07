"use client";

import { Box, Text } from "@chakra-ui/react";

import { useCountUp } from "@/lib/useCountUp";

type StatTotalProps = {
  /** Counts up from zero to this when the page opens. */
  value: number;
  format: (value: number) => string;
  caption: string;
};

/** A headline total set large, with a plain caption under it. */
export const StatTotal = ({ value, format, caption }: StatTotalProps) => {
  const animatedValue = useCountUp(value);

  return (
    <Box>
      <Text
        fontFamily="journal"
        fontSize={{ base: "4xl", xl: "6xl" }}
        fontWeight="medium"
        lineHeight="1"
        whiteSpace="nowrap"
        // Digits keep one width, so the number doesn't jitter as it counts.
        fontVariantNumeric="tabular-nums"
      >
        {format(animatedValue)}
      </Text>
      <Text marginTop="2" color="fg.muted">
        {caption}
      </Text>
    </Box>
  );
};
