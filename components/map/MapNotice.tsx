import { Center, Text } from "@chakra-ui/react";

/** Shown in the map's place (inside its frame) when it can't be drawn. */
export const MapNotice = ({ message }: { message: string }) => (
  <Center height="full" padding="4">
    <Text color="fg.muted" textAlign="center">
      {message}
    </Text>
  </Center>
);
