/**
 * The home cover's pre-encoded files, written by `scripts/generate-cover.mjs`
 * from `public/cover.jpg`. The hero serves them as plain static files rather
 * than through `/_next/image`, which encodes on the first request for each
 * width and format (see README). The script imports this module too, so the
 * widths and formats can't drift between the files and the markup.
 */

// 1920 is the source photo's width; wider screens get it stretched, as they
// did through next/image.
export const COVER_WIDTHS = [640, 960, 1280, 1920] as const;

// AVIF first: the <picture> offers it to browsers that support it, and WebP
// is the <img> fallback. Qualities are each encoder's own scale. The cover
// sits dimmed under a dark gradient, so these look the same as higher ones.
export const COVER_FORMATS = {
  avif: { mimeType: "image/avif", quality: 40 },
  webp: { mimeType: "image/webp", quality: 60 },
} as const;

export type CoverFormat = keyof typeof COVER_FORMATS;

/** Served path of the cover file at one width and format. */
export const coverPath = (width: number, format: CoverFormat): string =>
  `/cover/cover-${width}.${format}`;

/** A `srcset` listing every width of one format. */
export const coverSrcSet = (format: CoverFormat): string =>
  COVER_WIDTHS.map((width) => `${coverPath(width, format)} ${width}w`).join(
    ", ",
  );

// Shared by the hero's preload (server) and the <picture> (client), so both
// ask for the same files. Here rather than in the client component: a server
// component importing a value from a "use client" file gets a reference to
// it, not the value.

/** The cover fills the hero's width (its height can crop it, never widen it). */
export const COVER_SIZES = "100vw";
export const COVER_AVIF_SRCSET = coverSrcSet("avif");
export const COVER_WEBP_SRCSET = coverSrcSet("webp");
const COVER_LARGEST_WIDTH = COVER_WIDTHS[COVER_WIDTHS.length - 1];
/** The <img> fallback, and the preload's href: the largest file of each. */
export const COVER_FALLBACK_SRC = coverPath(COVER_LARGEST_WIDTH, "webp");
export const COVER_PRELOAD_SRC = coverPath(COVER_LARGEST_WIDTH, "avif");
