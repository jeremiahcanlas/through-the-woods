"use client";

import { Button, HStack } from "@chakra-ui/react";
import NextLink from "next/link";

import { COPY } from "@/data/copy";
import { ROUTES } from "@/lib/routes";
import { CenteredMessage } from "./CenteredMessage";

/** What an error boundary shows when a page throws while rendering. */
export const PageError = ({ onRetry }: { onRetry: () => void }) => (
  <CenteredMessage
    heading={COPY.pageError.heading}
    body={COPY.pageError.body}
    action={
      <HStack gap="3">
        <Button colorPalette="forest" onClick={onRetry}>
          {COPY.pageError.retry}
        </Button>
        <Button asChild variant="ghost">
          <NextLink href={ROUTES.trails}>{COPY.pageError.toTrails}</NextLink>
        </Button>
      </HStack>
    }
  />
);
