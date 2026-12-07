import { Text } from "@chakra-ui/react";

import { COPY } from "@/data/copy";

/**
 * Follows the label of a field that can be left blank. Most fields are
 * required, so the few optional ones are marked instead of every required
 * one getting an asterisk.
 */
export const OptionalMark = () => (
  <Text as="span" color="fg.muted" fontWeight="normal" marginStart="1.5">
    ({COPY.form.optional})
  </Text>
);
