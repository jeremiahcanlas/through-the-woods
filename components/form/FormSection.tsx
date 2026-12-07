import { Stack } from "@chakra-ui/react";
import type { ReactNode } from "react";

import { SectionHeading } from "../SectionHeading";

type FormSectionProps = {
  title: string;
  children: ReactNode;
};

/**
 * A group of related fields under a ruled h2. A heading rather than a
 * <fieldset> legend, so screen reader users can jump between sections the
 * same way they move through the rest of the site.
 */
export const FormSection = ({ title, children }: FormSectionProps) => (
  <Stack as="section" gap="7">
    <SectionHeading>{title}</SectionHeading>
    {children}
  </Stack>
);
