"use client";

import { useCallback, useState } from "react";

import {
  COVER_AVIF_SRCSET,
  COVER_FALLBACK_SRC,
  COVER_FORMATS,
  COVER_SIZES,
  COVER_WEBP_SRCSET,
} from "./coverImage";
import styles from "./CoverPhoto.module.css";

/**
 * The hero's cover photo. It starts transparent over the blurred placeholder
 * and fades in once the browser has it, so the blur turns into the photo
 * instead of being swapped in one frame.
 */
export const CoverPhoto = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  const markLoaded = useCallback(() => setIsLoaded(true), []);

  // On a fast connection the photo can finish before React hydrates, so its
  // load event fires before onLoad is listening. The ref runs on mount and
  // catches that case.
  const checkAlreadyLoaded = useCallback((image: HTMLImageElement | null) => {
    if (image?.complete && image.naturalWidth > 0) setIsLoaded(true);
  }, []);

  return (
    <picture>
      <source
        type={COVER_FORMATS.avif.mimeType}
        srcSet={COVER_AVIF_SRCSET}
        sizes={COVER_SIZES}
      />
      <img
        ref={checkAlreadyLoaded}
        className={styles.photo}
        data-loaded={isLoaded || undefined}
        src={COVER_FALLBACK_SRC}
        srcSet={COVER_WEBP_SRCSET}
        sizes={COVER_SIZES}
        alt=""
        fetchPriority="high"
        onLoad={markLoaded}
      />
    </picture>
  );
};
