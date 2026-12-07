import { Heading } from "@chakra-ui/react";
import type { ReactNode } from "react";

/**
 * A section's h2, set in the journal serif and ruled off underneath. Shared
 * by the statistics page and the trail form so the two read alike.
 */
export const SectionHeading = ({ children }: { children: ReactNode }) => (
  <Heading
    as="h2"
    fontFamily="journal"
    fontSize="2xl"
    fontWeight="medium"
    paddingBottom="3"
    marginBottom="5"
    borderBottomWidth="1px"
    borderColor="border.muted"
  >
    {children}
  </Heading>
);
