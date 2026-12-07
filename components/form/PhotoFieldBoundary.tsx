"use client";

import { Button, Stack, Text } from "@chakra-ui/react";
import { catchError, type ErrorInfo } from "next/error";

import { COPY } from "@/data/copy";

const PhotoFieldFallback = (
  // The boundary takes no props besides its children.
  _props: object,
  { retry }: ErrorInfo
) => (
  <Stack gap="3" align="start" role="alert">
    <Text color="fg.muted">{COPY.photos.fieldCrashed}</Text>
    <Button size="sm" variant="outline" onClick={retry}>
      {COPY.photos.retry}
    </Button>
  </Stack>
);

/**
 * An error boundary around the photo field, the part of the form that leans
 * on the most browser APIs (object URLs, IndexedDB, image decoding). If it
 * throws, only this part is replaced: everything typed into the rest of the
 * form stays. The picked photos live in the form's state, outside the
 * boundary, so they're still there after Try again.
 */
export const PhotoFieldBoundary = catchError(PhotoFieldFallback);
