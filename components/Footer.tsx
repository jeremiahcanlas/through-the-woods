import { Box, Container, Flex, Text } from "@chakra-ui/react";

import { COPY } from "@/data/copy";
import { FooterLink } from "./FooterLink";

/**
 * Site name on one side; on the other, where to report a problem and the
 * author's credit and portfolio link.
 */
export const Footer = () => (
  <Box as="footer" borderTopWidth="1px" borderColor="border.muted">
    <Container
      maxWidth="6xl"
      display="flex"
      flexDirection={{ base: "column", sm: "row" }}
      justifyContent="space-between"
      alignItems="center"
      gap="2"
      paddingY="8"
    >
      <Text
        fontSize="sm"
        fontWeight="bold"
        letterSpacing="widest"
        color="forest.500"
      >
        {COPY.site.heading}
      </Text>
      <Flex
        align="center"
        gap={{ base: "2", sm: "6" }}
        direction={{ base: "column", sm: "row" }}
        fontSize="sm"
        color="fg.muted"
        letterSpacing="label"
      >
        <FooterLink href={COPY.footer.issuesUrl}>
          {COPY.footer.reportIssue}
        </FooterLink>
        <Text>
          {COPY.footer.copyright(new Date().getFullYear())}{" "}
          <FooterLink href={COPY.footer.authorUrl}>
            {COPY.footer.authorName}
          </FooterLink>
        </Text>
      </Flex>
    </Container>
  </Box>
);
