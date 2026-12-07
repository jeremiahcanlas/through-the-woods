import { Box } from "@chakra-ui/react";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { DemoBanner } from "@/components/DemoBanner";
import { Footer } from "@/components/Footer";
import { Provider } from "@/components/ui/Provider";
import { COPY } from "@/data/copy";
import { FONT_VARIABLES } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: COPY.site.name,
    template: `${COPY.site.name} - %s`,
  },
  description: COPY.site.description,
  keywords: COPY.site.keywords,
};

// Declares the page dark, so browsers' automatic dark modes (Chrome's "Auto
// Dark Mode", Samsung Internet, dark-mode extensions) leave its colors alone
// instead of repainting the background around the photos. Chakra's "dark"
// class only changes its own tokens; it doesn't tell the browser.
export const viewport: Viewport = {
  colorScheme: "dark",
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  // The site is dark-only, so the class is fixed rather than toggled at runtime.
  <html lang="en" className={`dark ${FONT_VARIABLES}`}>
    <body>
      <Provider>
        <DemoBanner />
        <Box as="main" minHeight="100vh">
          {children}
        </Box>
        <Footer />
      </Provider>
    </body>
  </html>
);

export default RootLayout;
