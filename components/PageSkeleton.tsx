import { Container, Skeleton, SkeletonText } from "@chakra-ui/react";

/** Placeholder while localStorage-backed content loads after hydration. */
export const PageSkeleton = () => (
  <Container maxWidth="3xl" paddingY="8">
    <Skeleton height="10" width="60%" marginBottom="6" />
    <SkeletonText noOfLines={6} gap="4" />
  </Container>
);
