import { Button } from "@chakra-ui/react";
import NextLink from "next/link";

import { COPY } from "@/data/copy";
import { ROUTES } from "@/lib/routes";
import { CenteredMessage } from "./CenteredMessage";

export const TrailNotFound = () => (
  <CenteredMessage
    heading={COPY.trail.notFoundHeading}
    body={COPY.trail.notFoundBody}
    action={
      <Button asChild variant="outline">
        <NextLink href={ROUTES.trails}>{COPY.trail.backToTrails}</NextLink>
      </Button>
    }
  />
);
