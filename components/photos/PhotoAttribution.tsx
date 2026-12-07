import { Link, Text } from "@chakra-ui/react";

import { COPY } from "@/data/copy";
import type { PhotoCredit } from "@/lib/trail";

const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" } as const;

type PhotoAttributionProps = { credit: PhotoCredit };

/**
 * "Photo: Author, License" in the corner of a gallery photo. The author links
 * to the page the photo came from, and the license to its terms.
 */
export const PhotoAttribution = ({ credit }: PhotoAttributionProps) => (
  <Text
    as="figcaption"
    position="absolute"
    right="0"
    bottom="0"
    maxWidth="full"
    paddingX="2"
    paddingY="1"
    fontSize="2xs"
    color="fg"
    bg="blackAlpha.800"
    borderTopLeftRadius="md"
    truncate
  >
    {COPY.photos.creditLabel}{" "}
    {/* Inside rings: the gallery scrolls, so a ring outside would be clipped. */}
    <Link
      href={credit.sourceUrl}
      variant="underline"
      focusVisibleRing="inside"
      {...NEW_TAB}
    >
      {credit.author}
    </Link>
    {", "}
    {credit.licenseUrl ? (
      <Link
        href={credit.licenseUrl}
        variant="underline"
        focusVisibleRing="inside"
        {...NEW_TAB}
      >
        {credit.license}
      </Link>
    ) : (
      credit.license
    )}
  </Text>
);
