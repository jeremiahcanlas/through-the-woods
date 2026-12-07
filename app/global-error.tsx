"use client";

import { Provider } from "@/components/ui/Provider";
import { PageError } from "@/components/PageError";
import { COPY } from "@/data/copy";
import { FONT_VARIABLES } from "./fonts";
import "./globals.css";

type GlobalErrorProps = {
  error: unknown;
  retry: () => void;
};

/**
 * The last resort, for an error in the root layout itself (the provider,
 * banner or footer). It replaces the whole document, so it brings its own
 * <html>, theme provider and fonts.
 */
const GlobalError = ({ retry }: GlobalErrorProps) => (
  <html lang="en" className={`dark ${FONT_VARIABLES}`}>
    <body>
      <title>{COPY.site.name}</title>
      <Provider>
        <PageError onRetry={retry} />
      </Provider>
    </body>
  </html>
);

export default GlobalError;
