import { Box } from "@chakra-ui/react";
import type { ReactNode } from "react";

/** The map's rounded frame, shared by the map, its skeleton and notices. */
export const MapFrame = ({ children }: { children: ReactNode }) => (
  <Box height="full" overflow="hidden" borderWidth="1px" borderRadius="xl">
    {children}
  </Box>
);
