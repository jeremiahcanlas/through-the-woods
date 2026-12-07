"use client";

import {
  Box,
  Container,
  Flex,
  Grid,
  Heading,
  Link,
  Text,
} from "@chakra-ui/react";
import NextLink from "next/link";

import { COPY } from "@/data/copy";
import { formatDate } from "@/lib/format";
import { canEditTrail, useSession } from "@/lib/session";
import { useTrail } from "@/lib/trailStore";
import { useHasHydrated } from "@/lib/useHasHydrated";
import { DemoActionLink } from "./DemoActionLink";
import { PageContainer } from "./PageContainer";
import { PageSkeleton } from "./PageSkeleton";
import { PhotoGallery } from "./photos/PhotoGallery";
import { TrailFacts } from "./TrailFacts";
import { TrailNotFound } from "./TrailNotFound";

/** A trail's page, laid out like a journal entry: title, photos, write-up. */
export const TrailDetail = ({ id }: { id: string }) => {
  const trail = useTrail(id);
  const session = useSession();
  const hasHydrated = useHasHydrated();

  if (!trail) {
    return (
      <PageContainer>
        {hasHydrated ? <TrailNotFound /> : <PageSkeleton />}
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Container as="article" maxWidth="5xl">
        <Flex justify="space-between" align="center" minHeight="9">
          <Link asChild color="fg.muted" _hover={{ color: "fg" }}>
            <NextLink href="/trails">{COPY.trail.backToTrails}</NextLink>
          </Link>
          {/* Signed out, Edit starts the guest demo, which can edit any trail. */}
          {(!session || canEditTrail(session, trail)) && (
            <DemoActionLink href={`/trails/${trail.id}/edit`} size="sm">
              {COPY.trail.edit}
            </DemoActionLink>
          )}
        </Flex>

        <Text marginTop="8" color="fg.muted">
          {COPY.trail.placeAndDate(trail.city, formatDate(trail.createdAt))}
        </Text>
        <Heading
          as="h1"
          fontFamily="journal"
          fontSize={{ base: "4xl", md: "6xl" }}
          fontWeight="medium"
          lineHeight="1.05"
          marginTop="2"
        >
          {trail.title}
        </Heading>

        <PhotoGallery trailTitle={trail.title} photos={trail.photos ?? []} />

        {/* The figures follow the write-up: below it on phones, beside it on
            wider screens. Never reordered, so what's seen first is also what
            screen readers and the Tab key reach first. */}
        <Grid
          templateColumns={{
            base: "1fr",
            md: "minmax(0, 2fr) minmax(0, 1fr)",
          }}
          gap={{ base: "8", md: "16" }}
          marginTop="8"
          marginBottom="16"
        >
          <Text
            fontSize={{ base: "lg", md: "xl" }}
            lineHeight="1.7"
            // About 65 characters a line, a comfortable reading length.
            maxWidth="65ch"
            whiteSpace="pre-line"
          >
            {trail.description}
          </Text>
          <Box alignSelf="start">
            <TrailFacts trail={trail} />
          </Box>
        </Grid>
      </Container>
    </PageContainer>
  );
};
