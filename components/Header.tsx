import { Box, Heading, Link, Text } from "@chakra-ui/react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { preload } from "react-dom";
import { LuChevronDown } from "react-icons/lu";

import { COPY } from "@/data/copy";
import coverImage from "@/public/cover.jpg";
import {
  COVER_AVIF_SRCSET,
  COVER_FORMATS,
  COVER_PRELOAD_SRC,
  COVER_SIZES,
} from "./coverImage";
import { CoverPhoto } from "./CoverPhoto";
import styles from "./Header.module.css";
import { Nav } from "./Nav";
import { RECENT_SECTION_ID } from "./recentSection";

// The placeholder is only known at build time, so it reaches the stylesheet
// as a custom property (TypeScript's CSSProperties doesn't list those).
const coverStyle: CSSProperties & Record<"--cover-placeholder", string> = {
  "--cover-placeholder": `url(${coverImage.blurDataURL})`,
};
const TREES_WIDTH = 240;
const TREES_HEIGHT = 100;

/** The landing page's full-screen hero: cover photo, title, tagline and menu. */
export const Header = () => {
  // A <link rel="preload"> in <head>, so the download starts before the
  // browser reaches the <picture>. Only for AVIF: `type` makes browsers
  // without it skip the preload instead of fetching a file they can't use.
  preload(COVER_PRELOAD_SRC, {
    as: "image",
    type: COVER_FORMATS.avif.mimeType,
    imageSrcSet: COVER_AVIF_SRCSET,
    imageSizes: COVER_SIZES,
    fetchPriority: "high",
  });

  return (
    <Box
      className={styles.header}
      position="relative"
      width="100vw"
      // svh: the height with mobile browser toolbars showing, so the hero never
      // reaches under them.
      minHeight="100svh"
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      paddingX="6"
      paddingY="20"
      textAlign="center"
    >
      {/* Positioned and animated (parallax) in Header.module.css. The blurred
        placeholder is an 8 px wide copy inlined in the HTML (generated at build
        time from the static import), shown behind the photo until the photo
        fades in over it. */}
      <div className={styles.cover} style={coverStyle}>
        <CoverPhoto />
      </div>
      <div className={styles.scrim} />

      <Box
        animationName="fade-in, slide-from-bottom"
        animationDuration="0.8s"
        animationTimingFunction="ease-out"
        animationFillMode="both"
      >
        <Image
          src="/trees.svg"
          alt=""
          width={TREES_WIDTH}
          height={TREES_HEIGHT}
          // On phones this is the largest image when the page opens (the cover
          // behind it is faded), so it loads right away rather than lazily, and
          // ahead of other images.
          loading="eager"
          fetchPriority="high"
          style={{ margin: "0 auto" }}
        />
        <Heading
          as="h1"
          fontFamily="brand"
          fontSize={{ base: "3xl", sm: "5xl", lg: "6xl" }}
          lineHeight="1.1"
          letterSpacing="0.06em"
          // Lighter than the brand green so it reads over the photo's snow
          // (about 7:1 there; forest.500 managed under 4:1).
          color="forest.300"
          marginTop="4"
        >
          {COPY.site.heading}
        </Heading>
        <Text
          maxWidth="xl"
          marginX="auto"
          marginTop="4"
          fontSize={{ base: "md", sm: "lg" }}
          // fg.muted fell to 3.6:1 over the snow; this keeps it above 7:1.
          color="gray.200"
        >
          {COPY.site.tagline}
        </Text>
        <Nav />
      </Box>

      <Link
        href={`#${RECENT_SECTION_ID}`}
        aria-label={COPY.home.scrollHint}
        position="absolute"
        bottom="8"
        left="50%"
        translate="-50% 0"
        color="fg.muted"
        _hover={{ color: "fg" }}
      >
        <Box
          as="span"
          display="block"
          animationName="bounce"
          animationDuration="2s"
          animationIterationCount="infinite"
          _motionReduce={{ animation: "none" }}
        >
          <LuChevronDown size="28" aria-hidden />
        </Box>
      </Link>
    </Box>
  );
};
