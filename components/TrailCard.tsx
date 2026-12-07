"use client";

import {
  Box,
  Heading,
  LinkBox,
  LinkOverlay,
  Text,
  type BoxProps,
} from "@chakra-ui/react";
import NextLink from "next/link";

import { COPY } from "@/data/copy";
import { formatNumber } from "@/lib/format";
import { getPhotoAlt, type Trail } from "@/lib/trail";
import { TrailPhotoImage } from "./photos/TrailPhotoImage";

type CardSize = "md" | "sm";
type CardHeadingLevel = "h2" | "h3";

/**
 * The small card's fixed width (the map popup). Wide enough to keep the
 * figures line on one line.
 */
export const SMALL_CARD_WIDTH = "18rem";

/**
 * What changes with the card's size. "md" is the grid card on /trails and the
 * home page; "sm" is the popup over the map, at SMALL_CARD_WIDTH.
 */
const CARD_SIZE_STYLES: Record<
  CardSize,
  {
    /** The cover's rendered width, for next/image to pick a file size. */
    coverSizes: string;
    padding: BoxProps["padding"];
    /** Room for the fade above the text. */
    fadeHeight: BoxProps["paddingTop"];
    titleSize: BoxProps["fontSize"];
    detailSize: BoxProps["fontSize"];
  }
> = {
  md: {
    // One of three grid columns from the md breakpoint, full width below.
    coverSizes: "(min-width: 768px) 33vw, 100vw",
    padding: { base: "5", md: "6" },
    // Less on phones, where cards are shorter and a tall fade would darken
    // most of the photo.
    fadeHeight: { base: "10", md: "20" },
    titleSize: "2xl",
    detailSize: "md",
  },
  sm: {
    coverSizes: SMALL_CARD_WIDTH,
    padding: "4",
    fadeHeight: "8",
    titleSize: "lg",
    detailSize: "sm",
  },
};
// A slight push-in on hover. Transform only, so the GPU handles it without
// repainting the photo.
const HOVER_ZOOM = "scale(1.03)";
const GRADIENT_UNDER_TEXT =
  "linear-gradient(to top, {colors.blackAlpha.900}, {colors.blackAlpha.800} 70%, transparent)";

type TrailCardProps = {
  trail: Trail;
  size?: CardSize;
  /** Loads the cover photo first, for a card on screen when the page opens. */
  isAboveTheFold?: boolean;
  /**
   * One level below the heading the card sits under, so screen reader users
   * navigating by heading don't find a skipped level: h2 straight under a
   * page's h1, h3 under a section's h2.
   */
  headingLevel?: CardHeadingLevel;
};

/**
 * A trail as its cover photo with the area, name and figures set over the
 * bottom of it. The whole card is one link (LinkOverlay stretches the title's
 * link over it).
 */
export const TrailCard = ({
  trail,
  size = "md",
  isAboveTheFold = false,
  headingLevel = "h2",
}: TrailCardProps) => {
  const coverPhoto = trail.photos?.[0];
  const sizeStyles = CARD_SIZE_STYLES[size];

  return (
    <LinkBox
      as="article"
      className="group"
      position="relative"
      display="flex"
      flexDirection="column"
      justifyContent="flex-end"
      aspectRatio="4 / 3"
      overflow="hidden"
      borderRadius="md"
      // Shows as a quiet frame for trails without photos.
      bg="bg.muted"
      // Its own stacking context, so the photo's negative z-index puts it
      // behind the text but still in front of this background.
      isolation="isolate"
    >
      {coverPhoto && (
        <Box
          position="absolute"
          inset="0"
          zIndex="-1"
          transition="transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)"
          _groupHover={{ transform: HOVER_ZOOM }}
          _motionReduce={{ transition: "none" }}
        >
          <TrailPhotoImage
            photo={coverPhoto}
            alt={getPhotoAlt(trail.title, coverPhoto, 0)}
            sizes={sizeStyles.coverSizes}
            isAboveTheFold={isAboveTheFold}
          />
        </Box>
      )}

      {/* Not positioned: LinkOverlay stretches the link over its nearest
          positioned ancestor, which has to be the whole card. */}
      <Box
        padding={sizeStyles.padding}
        paddingTop={sizeStyles.fadeHeight}
        // Darkens the bottom of the photo under the text, fading out above
        // it, so the text stays readable over bright snow, sky or water.
        // Stays dark through the text, then fades out above it. Chakra reads
        // the {colors.…} references as theme tokens.
        bgImage={GRADIENT_UNDER_TEXT}
      >
        <Text fontSize="sm" color="whiteAlpha.900" truncate>
          {trail.city}
        </Text>
        <Heading
          as={headingLevel}
          fontFamily="journal"
          fontSize={sizeStyles.titleSize}
          fontWeight="medium"
          lineHeight="1.2"
          color="white"
        >
          <LinkOverlay
            asChild
            textUnderlineOffset="4px"
            _groupHover={{ textDecoration: "underline" }}
          >
            <NextLink href={`/trails/${trail.id}`}>{trail.title}</NextLink>
          </LinkOverlay>
        </Heading>
        <Text
          marginTop="1"
          fontSize={sizeStyles.detailSize}
          color="whiteAlpha.900"
          fontVariantNumeric="tabular-nums"
        >
          {COPY.trail.cardFigures(
            `${formatNumber(trail.distanceKm)} km`,
            `${formatNumber(trail.elevationM)} m`,
            trail.difficulty
          )}
        </Text>
      </Box>
    </LinkBox>
  );
};
