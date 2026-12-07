"use client";

import { Skeleton } from "@chakra-ui/react";
import Image from "next/image";
import type { CSSProperties } from "react";

import type { TrailPhoto } from "@/lib/trail";
import { usePhotoSrc } from "@/lib/usePhotoSrc";

type PhotoFit = "cover" | "contain";

const FIT_STYLES: Record<PhotoFit, CSSProperties> = {
  cover: { objectFit: "cover" },
  contain: { objectFit: "contain" },
};

type TrailPhotoImageProps = {
  photo: TrailPhoto;
  alt: string;
  /** Rendered widths for next/image to pick a file size, e.g. "100vw". */
  sizes: string;
  fit?: PhotoFit;
  /**
   * For a photo on screen when the page opens, like the largest one there:
   * loads it right away and ahead of other images, instead of lazily.
   */
  isAboveTheFold?: boolean;
};

/** Fills its nearest positioned parent. */
export const TrailPhotoImage = ({
  photo,
  alt,
  sizes,
  fit = "cover",
  isAboveTheFold = false,
}: TrailPhotoImageProps) => {
  const src = usePhotoSrc(photo);

  if (!src) {
    return <Skeleton position="absolute" inset="0" />;
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      // What Next.js recommends for above-the-fold images, over `preload`.
      loading={isAboveTheFold ? "eager" : "lazy"}
      fetchPriority={isAboveTheFold ? "high" : "auto"}
      style={FIT_STYLES[fit]}
      // Object URLs point into this browser, so Next's optimizer can't fetch them.
      unoptimized={photo.kind === "uploaded"}
    />
  );
};
