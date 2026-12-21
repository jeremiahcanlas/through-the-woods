import { Box, Heading, Link } from "@chakra-ui/react";
import NextLink from "next/link";
import type { ReactNode } from "react";

import { COPY } from "@/data/copy";
import { ROUTES } from "@/lib/routes";

// The fade under the sticky header, also used as the gap above the page's
// content. At the top of the page the fade then only covers empty space, and
// content starts fading as it scrolls up into it.
const HEADER_FADE_HEIGHT = "8";

type PageContainerProps = {
  children: ReactNode;
  title?: string;
};

/** Page shell with the sticky site name linking home. */
export const PageContainer = ({ children, title }: PageContainerProps) => (
  <Box minHeight="100vh" marginBottom="6">
    <Box
      position="sticky"
      top="0"
      zIndex="sticky"
      // The page's own background (Chakra paints the body with "bg"), so the
      // header itself is invisible and content just disappears under it.
      bg="bg"
      // A strip below the header that fades from its color to clear, so
      // content scrolling up fades out instead of being cut off at its edge.
      // Clicks pass through it to the page underneath.
      _after={{
        content: '""',
        position: "absolute",
        top: "100%",
        insetX: "0",
        height: HEADER_FADE_HEIGHT,
        bgGradient: "to-b",
        gradientFrom: "bg",
        gradientTo: "transparent",
        pointerEvents: "none",
      }}
    >
      <Link
        asChild
        display="inline-block"
        paddingY="4"
        paddingX="6"
        fontSize={{ base: "md", sm: "2xl" }}
        fontWeight="bold"
        letterSpacing="widest"
        color="forest.500"
        textDecoration="none"
      >
        <NextLink href={ROUTES.home} aria-label={COPY.site.homeLinkLabel}>
          {COPY.site.heading}
        </NextLink>
      </Link>
    </Box>

    <Box marginTop={HEADER_FADE_HEIGHT}>
      {title && (
        <Heading
          as="h1"
          fontSize="3xl"
          letterSpacing="2px"
          textAlign={{ base: "start", md: "center" }}
          paddingX="8"
          marginBottom="8"
        >
          {title}
        </Heading>
      )}
      {children}
    </Box>
  </Box>
);
