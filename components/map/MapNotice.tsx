import { Center, Stack, Text } from "@chakra-ui/react";
import type { ReactNode } from "react";

type MapNoticeProps = {
  message: string;
  /** Somewhere to go instead, such as a link to the tiles view. */
  action?: ReactNode;
};

/** Shown in the map's place (inside its frame) when it can't be drawn. */
export const MapNotice = ({ message, action }: MapNoticeProps) => (
  <Center height="full" padding="4">
    <Stack gap="3" align="center" textAlign="center">
      <Text color="fg.muted">{message}</Text>
      {action}
    </Stack>
  </Center>
);
