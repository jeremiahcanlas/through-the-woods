import { Container, Heading, Stack, Text } from "@chakra-ui/react";
import type { ReactNode } from "react";

type CenteredMessageProps = {
  heading?: string;
  body: string;
  action?: ReactNode;
};

/** Short centered notice for empty, not-found and signed-out states. */
export const CenteredMessage = ({ heading, body, action }: CenteredMessageProps) => (
  <Container maxWidth="lg" textAlign="center" paddingY="16">
    <Stack gap="4" align="center">
      {heading && (
        <Heading as="h1" fontSize="2xl">
          {heading}
        </Heading>
      )}
      <Text color="fg.muted">{body}</Text>
      {action}
    </Stack>
  </Container>
);
