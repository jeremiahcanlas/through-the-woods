import { Container, Heading, Link, Stack, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import type { ReactNode } from "react";

import { PageContainer } from "../PageContainer";

type TrailFormPageProps = {
  title: string;
  intro?: string;
  backHref: string;
  backLabel: string;
  children: ReactNode;
};

/**
 * The create and edit pages' frame, set like a trail page: a back link, then
 * a journal-serif title, so writing a trail looks like the page it becomes.
 */
export const TrailFormPage = ({
  title,
  intro,
  backHref,
  backLabel,
  children,
}: TrailFormPageProps) => (
  <PageContainer>
    <Container maxWidth="3xl" paddingBottom="16">
      <Link asChild color="fg.muted" _hover={{ color: "fg" }}>
        <NextLink href={backHref}>{backLabel}</NextLink>
      </Link>
      <Stack gap="3" marginTop="8" marginBottom="12">
        <Heading
          as="h1"
          fontFamily="journal"
          fontSize={{ base: "4xl", md: "5xl" }}
          fontWeight="medium"
          lineHeight="1.05"
        >
          {title}
        </Heading>
        {intro && (
          <Text color="fg.muted" maxWidth="55ch">
            {intro}
          </Text>
        )}
      </Stack>
      {children}
    </Container>
  </PageContainer>
);
