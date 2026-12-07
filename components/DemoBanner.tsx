"use client";

import { Alert, Button } from "@chakra-ui/react";

import { toaster } from "@/components/ui/Toaster";
import { COPY } from "@/data/copy";
import { isGuest, useSession } from "@/lib/session";
import { resetTrails } from "@/lib/trailStore";

/** Tells guests their changes are sandboxed, and lets them start over. */
export const DemoBanner = () => {
  const session = useSession();

  if (!isGuest(session)) {
    return null;
  }

  const resetDemo = () => {
    resetTrails();
    toaster.create({ type: "success", ...COPY.demo.resetDone });
  };

  return (
    <Alert.Root status="info" variant="subtle" borderRadius="0" alignItems="center">
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>{COPY.demo.title}</Alert.Title>
        <Alert.Description>{COPY.demo.description}</Alert.Description>
      </Alert.Content>
      <Button size="xs" variant="outline" flexShrink="0" onClick={resetDemo}>
        {COPY.demo.reset}
      </Button>
    </Alert.Root>
  );
};
