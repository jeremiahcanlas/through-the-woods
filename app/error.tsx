"use client";

import { PageContainer } from "@/components/PageContainer";
import { PageError } from "@/components/PageError";

type ErrorPageProps = {
  error: unknown;
  retry: () => void;
};

/**
 * Catches an error thrown while rendering any page, below the root layout,
 * so the banner and footer stay and only the page is replaced. `retry`
 * renders the page again; Next also clears this when the visitor navigates.
 */
const ErrorPage = ({ retry }: ErrorPageProps) => (
  <PageContainer>
    <PageError onRetry={retry} />
  </PageContainer>
);

export default ErrorPage;
