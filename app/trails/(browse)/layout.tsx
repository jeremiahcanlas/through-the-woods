import { Flex, Stack } from "@chakra-ui/react";
import { connection } from "next/server";
import type { ReactNode } from "react";

import { PageContainer } from "@/components/PageContainer";
import { NewTrailButton } from "@/components/trails/NewTrailButton";
import { TrailSearchInput } from "@/components/trails/TrailSearchInput";
import { TrailSearchStatus } from "@/components/trails/TrailSearchStatus";
import { TrailViewToggle } from "@/components/trails/TrailViewToggle";
import { COPY } from "@/data/copy";

// Shared by the two views of the trails page: tiles (/trails) and the map
// (/trails/map). The (browse) group keeps trail pages and the create form out
// of it. Being in the layout, the search and the toggle stay mounted when the
// view changes.
const TrailsLayout = async ({ children }: { children: ReactNode }) => {
  // The search lives in the URL (?q=). Rendering per request lets the server
  // read it, so a reloaded or shared search arrives already filtered. A
  // prerendered page can't know the query, so its trails would only appear
  // once the browser had loaded and run the page's JavaScript.
  await connection();

  return (
    <PageContainer title={COPY.trails.title}>
      <Flex direction="column" align="center" paddingX="8" gap="8">
        <Stack align="center" gap="3" width="full">
          <Flex justify="center" align="center" wrap="wrap" gap="4" width="full">
            <TrailSearchInput />
            <TrailViewToggle />
            <NewTrailButton />
          </Flex>
          <TrailSearchStatus />
        </Stack>
        {children}
      </Flex>
    </PageContainer>
  );
};

export default TrailsLayout;
