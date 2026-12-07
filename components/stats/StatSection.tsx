import { Box } from "@chakra-ui/react";
import type { ReactNode } from "react";

import { SectionHeading } from "../SectionHeading";

type StatSectionProps = {
  title: string;
  children: ReactNode;
};

/** A headed group on the statistics page, ruled off under its heading. */
export const StatSection = ({ title, children }: StatSectionProps) => (
  <Box as="section">
    <SectionHeading>{title}</SectionHeading>
    {children}
  </Box>
);
