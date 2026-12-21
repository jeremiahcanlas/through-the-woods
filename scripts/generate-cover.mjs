// Writes the home cover's AVIF and WebP files to public/cover/, one per width
// and format listed in components/coverImage.ts, from public/cover.jpg. The
// output is committed; rerun this after replacing the photo or changing a
// width or quality. AVIF at high effort is slow (several seconds a file),
// which is why it happens here once rather than on a visitor's request.
// Usage: node scripts/generate-cover.mjs
import { mkdirSync } from "node:fs";
import sharp from "sharp";

// Node strips the types when it loads a .ts file. It also warns that the
// package has no "type" field; that's harmless here.
import {
  COVER_FORMATS,
  COVER_WIDTHS,
  coverPath,
} from "../components/coverImage.ts";

const SOURCE_FILE = "public/cover.jpg";
const PUBLIC_DIR = "public";
// 0-9: slower encodes, smaller files at the same quality.
const AVIF_EFFORT = 9;

mkdirSync(`${PUBLIC_DIR}/cover`, { recursive: true });

for (const width of COVER_WIDTHS) {
  for (const [format, { quality }] of Object.entries(COVER_FORMATS)) {
    const options =
      format === "avif" ? { quality, effort: AVIF_EFFORT } : { quality };
    const outputFile = `${PUBLIC_DIR}${coverPath(width, format)}`;
    const { size } = await sharp(SOURCE_FILE)
      .resize({ width, withoutEnlargement: true })
      .toFormat(format, options)
      .toFile(outputFile);
    console.log(`${outputFile}  ${Math.round(size / 1024)} KB`);
  }
}
