import { Flex } from "@chakra-ui/react";

import { Header } from "@/components/Header";
import { Recent } from "@/components/Recent";

const HomePage = () => (
  // `clip`, not `hidden`: a `hidden` box is a scroll container, which would
  // capture the header's scroll timeline (its parallax) and freeze it.
  <Flex direction="column" align="center" overflow="clip">
    <Header />
    <Recent />
  </Flex>
);

export default HomePage;
