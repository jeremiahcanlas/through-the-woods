import { Box } from "@chakra-ui/react";

import type { TrailPhoto } from "@/lib/trail";
import { PhotoAttribution } from "./PhotoAttribution";
import { TrailPhotoImage } from "./TrailPhotoImage";

// The trail page's article is at most 5xl (1024px) wide, and full width
// below that.
const GALLERY_SIZES = "(min-width: 1024px) 1024px, 100vw";

type GallerySlideProps = {
  photo: TrailPhoto;
  alt: string;
  isAboveTheFold?: boolean;
  /**
   * One of the copies at each end of the looping gallery. Inert, so screen
   * readers and the Tab key skip it and each photo is only met once.
   */
  isCopy?: boolean;
};

/** One full-width photo in PhotoGallery, with its credit. */
export const GallerySlide = ({
  photo,
  alt,
  isAboveTheFold = false,
  isCopy = false,
}: GallerySlideProps) => (
  <Box
    as="figure"
    position="relative"
    flex="0 0 100%"
    aspectRatio="3 / 2"
    scrollSnapAlign="center"
    // One photo per swipe, even on a fast flick.
    scrollSnapStop="always"
    inert={isCopy}
  >
    <TrailPhotoImage
      photo={photo}
      alt={alt}
      sizes={GALLERY_SIZES}
      fit="contain"
      isAboveTheFold={isAboveTheFold}
    />
    {photo.kind === "published" && photo.credit && (
      <PhotoAttribution credit={photo.credit} />
    )}
  </Box>
);
