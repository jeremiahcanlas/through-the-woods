"use client";

import { Button } from "@chakra-ui/react";

import { COPY } from "@/data/copy";
import { CenteredMessage } from "./CenteredMessage";
import { startDemo } from "./startDemo";

/**
 * Shown on create and edit when nobody is signed in. Offers the demo rather
 * than a login link: visitors who get here (from a shared link, say) are
 * almost always guests, and signing in re-renders the page they asked for.
 */
export const SignInRequired = () => (
  <CenteredMessage
    body={COPY.auth.demoRequired}
    action={
      <Button colorPalette="forest" onClick={startDemo}>
        {COPY.auth.tryDemo}
      </Button>
    }
  />
);
