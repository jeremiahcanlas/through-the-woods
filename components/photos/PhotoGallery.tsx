"use client";

import { Box, Flex, IconButton } from "@chakra-ui/react";
import { HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi";

import { COPY } from "@/data/copy";
import { getPhotoAlt, getPhotoKey, type TrailPhoto } from "@/lib/trail";
import { GallerySlide } from "./GallerySlide";
import { useLoopingGallery } from "./useLoopingGallery";

type PhotoGalleryProps = {
  trailTitle: string;
  photos: TrailPhoto[];
};

/**
 * One photo at a time, using native CSS scroll snapping: swipe on touch,
 * arrow keys once focused, and previous/next buttons for mouse users. It
 * loops, so the photo after the last is the first (see useLoopingGallery).
 */
export const PhotoGallery = ({ trailTitle, photos }: PhotoGalleryProps) => {
  const { scrollerRef, hasCopies, showAdjacentPhoto, scrollerHandlers } =
    useLoopingGallery(photos.length);

  if (photos.length === 0) {
    return null;
  }

  const firstPhoto = photos[0];
  const lastPhoto = photos[photos.length - 1];

  return (
    <Box position="relative" marginY="8">
      <Flex
        ref={scrollerRef}
        role="region"
        aria-label={COPY.photos.galleryLabel(trailTitle)}
        tabIndex={0}
        overflowX="auto"
        scrollSnapType="x mandatory"
        borderRadius="md"
        focusVisibleRing="outside"
        css={{ scrollbarWidth: "none" }}
        {...scrollerHandlers}
      >
        {hasCopies && <GallerySlide photo={lastPhoto} alt="" isCopy />}
        {photos.map((photo, index) => (
          <GallerySlide
            key={getPhotoKey(photo)}
            photo={photo}
            alt={getPhotoAlt(trailTitle, photo, index)}
            isAboveTheFold={index === 0}
          />
        ))}
        {hasCopies && <GallerySlide photo={firstPhoto} alt="" isCopy />}
      </Flex>

      {photos.length > 1 && (
        <>
          <IconButton
            aria-label={COPY.photos.previous}
            position="absolute"
            left="2"
            top="50%"
            translate="0 -50%"
            rounded="full"
            variant="subtle"
            onClick={() => showAdjacentPhoto(-1)}
          >
            <HiOutlineChevronLeft />
          </IconButton>
          <IconButton
            aria-label={COPY.photos.next}
            position="absolute"
            right="2"
            top="50%"
            translate="0 -50%"
            rounded="full"
            variant="subtle"
            onClick={() => showAdjacentPhoto(1)}
          >
            <HiOutlineChevronRight />
          </IconButton>
        </>
      )}
    </Box>
  );
};
