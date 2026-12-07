"use client";

import { LuPlus } from "react-icons/lu";

import { COPY } from "@/data/copy";
import { DemoActionLink } from "../DemoActionLink";

/**
 * Opens the create form. Shown to everyone: for signed-out visitors it's the
 * main way into the guest demo (see DemoActionLink).
 */
export const NewTrailButton = () => (
  <DemoActionLink href="/trails/create">
    <LuPlus /> {COPY.trails.newTrail}
  </DemoActionLink>
);
