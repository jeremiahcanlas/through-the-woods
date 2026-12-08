"use client";

import { Link } from "@chakra-ui/react";
import NextLink from "next/link";
import { useSearchParams } from "next/navigation";

import { COPY } from "@/data/copy";
import { MapNotice } from "./MapNotice";

const TILES_VIEW_HREF = "/trails";

/**
 * Shown in the map's place when Mapbox refuses the token, so visitors get a
 * way on to the trails instead of a blank frame. The link keeps the search,
 * like the view toggle above the map.
 */
export const MapLoadFailedNotice = () => {
  const search = useSearchParams().toString();

  return (
    <MapNotice
      message={COPY.map.loadFailed}
      action={
        <Link asChild color="forest.300" textUnderlineOffset="3px">
          {/* Replace, as the view toggle does, so the back button skips the
              broken map. */}
          <NextLink
            href={search ? `${TILES_VIEW_HREF}?${search}` : TILES_VIEW_HREF}
            replace
          >
            {COPY.map.toTiles}
          </NextLink>
        </Link>
      }
    />
  );
};
