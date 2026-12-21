"use client";

import { Stack } from "@chakra-ui/react";
import NextLink from "next/link";
import {
  LuChartNoAxesColumn,
  LuLogOut,
  LuMountainSnow,
  LuSquarePen,
} from "react-icons/lu";

import { toaster } from "@/components/ui/Toaster";
import { COPY } from "@/data/copy";
import { ROUTES } from "@/lib/routes";
import { isGuest, signOut, useSession } from "@/lib/session";
import { SweepButton } from "./SweepButton";

// Fixed widths so the buttons match each other. Four (signed in) still fit
// in a row at the md breakpoint.
const NAV_BUTTON_WIDTH = { base: "90vw", sm: "xs", md: "40", lg: "48" };

export const Nav = () => {
  const session = useSession();

  // Guests never logged in (the demo started from New Trail or Edit), so
  // their way out says what it ends. The owner keeps "Log out".
  const isInDemo = isGuest(session);

  const logOut = () => {
    signOut();
    toaster.create({
      type: "success",
      ...(isInDemo ? COPY.demoExited : COPY.logout),
    });
  };

  return (
    <Stack
      as="nav"
      direction={{ base: "column", md: "row" }}
      justify="center"
      paddingX="4"
      marginTop="8"
      gap="3"
    >
      <SweepButton asChild size="lg" width={NAV_BUTTON_WIDTH}>
        <NextLink href={ROUTES.trails}>
          {COPY.nav.trails} <LuMountainSnow />
        </NextLink>
      </SweepButton>

      <SweepButton asChild size="lg" width={NAV_BUTTON_WIDTH}>
        <NextLink href={ROUTES.statistics}>
          {COPY.nav.stats} <LuChartNoAxesColumn />
        </NextLink>
      </SweepButton>

      {/* Signing in isn't a menu item: visitors start the demo from New Trail
          or Edit (DemoActionLink), and the owner signs in at /login. */}
      {session && (
        <>
          <SweepButton asChild size="lg" width={NAV_BUTTON_WIDTH}>
            <NextLink href={ROUTES.createTrail}>
              {COPY.nav.create} <LuSquarePen />
            </NextLink>
          </SweepButton>
          <SweepButton
            size="lg"
            width={NAV_BUTTON_WIDTH}
            colorPalette="red"
            onClick={logOut}
          >
            {isInDemo ? COPY.nav.exitDemo : COPY.nav.logOut} <LuLogOut />
          </SweepButton>
        </>
      )}
    </Stack>
  );
};
