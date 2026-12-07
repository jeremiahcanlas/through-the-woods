import { Box, Flex, List, Text } from "@chakra-ui/react";

import { COPY } from "@/data/copy";
import type { BarItem } from "@/lib/stats";

// 8px bars, whose fully rounded ends come out as 4px radii.
const BAR_HEIGHT = "2";

type BarListProps = {
  items: BarItem[];
};

/**
 * Horizontal bars, one per item, each labelled with its name and count.
 * Every bar has its number written beside it, so there's no tooltip, and the
 * list reads as plain text to screen readers.
 */
export const BarList = ({ items }: BarListProps) => {
  const largestCount = Math.max(...items.map((item) => item.count), 0);

  return (
    <List.Root as="ul" listStyle="none" gap="4">
      {items.map((item) => (
        <List.Item
          key={item.label}
          display="block"
          aria-label={COPY.stats.barCount(item.label, item.count)}
        >
          <Flex justify="space-between" fontSize="sm" marginBottom="1.5">
            <Text>{item.label}</Text>
            <Text color="fg.muted" fontVariantNumeric="tabular-nums">
              {item.count}
            </Text>
          </Flex>
          <Box
            height={BAR_HEIGHT}
            borderRadius="full"
            bg="whiteAlpha.100"
            aria-hidden
          >
            <Box
              height="full"
              width={
                largestCount > 0 ? `${(item.count / largestCount) * 100}%` : "0"
              }
              borderRadius="full"
              bg="forest.400"
            />
          </Box>
        </List.Item>
      ))}
    </List.Root>
  );
};
