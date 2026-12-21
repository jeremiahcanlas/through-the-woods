"use client";

import { HStack, Link } from "@chakra-ui/react";
import NextLink from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { LuLayoutGrid, LuMap } from "react-icons/lu";

import { COPY } from "@/data/copy";
import { ROUTES } from "@/lib/routes";

const TRAIL_VIEWS = [
  { href: ROUTES.trails, label: COPY.trails.tilesView, Icon: LuLayoutGrid },
  { href: ROUTES.trailMap, label: COPY.trails.mapView, Icon: LuMap },
];

/**
 * Switches the trails page between tiles and the map. Each view is its own
 * route, so it survives a reload and can be shared, and going back from a
 * trail returns to the view it was opened from. The links keep the URL's
 * query, so the search carries over.
 */
export const TrailViewToggle = () => {
  const pathname = usePathname();
  const search = useSearchParams().toString();

  return (
    <HStack
      as="nav"
      aria-label={COPY.trails.viewsLabel}
      // Matches the height of the New Trail button beside it.
      height="10"
      gap="1"
      padding="1"
      borderWidth="1px"
      borderRadius="full"
    >
      {TRAIL_VIEWS.map(({ href, label, Icon }) => (
        <Link
          key={href}
          asChild
          height="full"
          paddingX="4"
          gap="2"
          borderRadius="full"
          fontSize="sm"
          fontWeight="medium"
          letterSpacing="label"
          color="fg.muted"
          textDecoration="none"
          colorPalette="forest"
          focusVisibleRing="outside"
          transition="background-color {durations.moderate}, color {durations.moderate}"
          _hover={{ color: "fg", bg: "forest.subtle", textDecoration: "none" }}
          _currentPage={{
            color: "forest.contrast",
            bg: "forest.solid",
            _hover: { color: "forest.contrast", bg: "forest.solid" },
          }}
        >
          {/* Replace, not push: switching views shouldn't add history
              entries that the back button has to step through. */}
          <NextLink
            href={search ? `${href}?${search}` : href}
            replace
            aria-current={pathname === href ? "page" : undefined}
          >
            <Icon aria-hidden /> {label}
          </NextLink>
        </Link>
      ))}
    </HStack>
  );
};
