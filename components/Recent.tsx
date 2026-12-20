"use client";

import { Container, Flex, Heading, SimpleGrid } from "@chakra-ui/react";
import NextLink from "next/link";
import { LuArrowRight } from "react-icons/lu";

import { COPY } from "@/data/copy";
import { ROUTES } from "@/lib/routes";
import { useTrails } from "@/lib/trailStore";
import { RECENT_SECTION_ID } from "./recentSection";
import { SweepButton } from "./SweepButton";
import { TrailCard } from "./TrailCard";

const RECENT_TRAIL_COUNT = 3;

/** The landing page's newest trails, as a row of photo cards. */
export const Recent = () => {
  const recentTrails = useTrails().slice(0, RECENT_TRAIL_COUNT);

  return (
    <Container
      as="section"
      id={RECENT_SECTION_ID}
      maxWidth="6xl"
      paddingY="16"
      // Leaves room above the heading when the scroll hint jumps here.
      scrollMarginTop="8"
    >
      {/* Set like the statistics page's section headings: the journal serif
          in sentence case, ruled off underneath. */}
      <Flex
        justify="space-between"
        align="flex-end"
        wrap="wrap"
        gap="4"
        paddingBottom="4"
        marginBottom="6"
        borderBottomWidth="1px"
        borderColor="border.muted"
      >
        <Heading
          as="h2"
          textStyle="journal"
          fontSize={{ base: "3xl", md: "4xl" }}
          lineHeight="heading"
        >
          {COPY.home.recentHeading}
        </Heading>
        <SweepButton asChild size="sm">
          <NextLink href={ROUTES.trails}>
            {COPY.home.viewAll} <LuArrowRight />
          </NextLink>
        </SweepButton>
      </Flex>

      <SimpleGrid columns={{ base: 1, md: 3 }} gap="4">
        {recentTrails.map((trail) => (
          <TrailCard key={trail.id} trail={trail} headingLevel="h3" />
        ))}
      </SimpleGrid>
    </Container>
  );
};
