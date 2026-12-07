"use client";

import { CloseButton, Input, InputGroup } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import { LuSearch } from "react-icons/lu";

import { COPY } from "@/data/copy";
import { SEARCH_PARAM, useTrailSearchQuery } from "@/lib/trailSearch";

// The URL is updated once typing pauses, not on every keystroke: Safari
// throws after 100 history updates in 10 seconds.
const URL_UPDATE_DELAY_MS = 200;

const writeQueryToUrl = (query: string) => {
  const params = new URLSearchParams(window.location.search);
  const trimmedQuery = query.trim();

  if (trimmedQuery) {
    params.set(SEARCH_PARAM, trimmedQuery);
  } else {
    params.delete(SEARCH_PARAM);
  }

  const search = params.toString();
  // Next.js feeds native history updates into useSearchParams, so the views
  // re-filter without a server request. Replace, so the back button doesn't
  // step through every search typed.
  window.history.replaceState(
    null,
    "",
    search ? `?${search}` : window.location.pathname
  );
};

/**
 * Search box for the trails page. It writes the query to the URL (?q=), and
 * both views filter on it, so a search survives switching views, reloading
 * and coming back from a trail.
 */
export const TrailSearchInput = () => {
  const urlQuery = useTrailSearchQuery();
  // The URL sets the starting value. After that the input leads and the URL
  // follows, so typing never waits on it.
  const [value, setValue] = useState(urlQuery);
  const inputRef = useRef<HTMLInputElement>(null);
  const pendingUrlUpdate = useRef<number>(undefined);

  // Drops an update still waiting when the page is left, so it can't land on
  // the next page's URL.
  useEffect(() => () => window.clearTimeout(pendingUrlUpdate.current), []);

  const updateQuery = (nextValue: string) => {
    setValue(nextValue);
    window.clearTimeout(pendingUrlUpdate.current);
    pendingUrlUpdate.current = window.setTimeout(
      () => writeQueryToUrl(nextValue),
      URL_UPDATE_DELAY_MS
    );
  };

  const clearQuery = () => {
    setValue("");
    window.clearTimeout(pendingUrlUpdate.current);
    writeQueryToUrl("");
    inputRef.current?.focus();
  };

  return (
    <InputGroup
      role="search"
      width={{ base: "full", sm: "xs" }}
      startElement={<LuSearch />}
      endElement={
        value ? (
          <CloseButton
            size="xs"
            marginEnd="-2"
            borderRadius="full"
            aria-label={COPY.trails.clearSearch}
            onClick={clearQuery}
          />
        ) : undefined
      }
    >
      <Input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(event) => updateQuery(event.target.value)}
        placeholder={COPY.trails.searchPlaceholder}
        aria-label={COPY.trails.searchLabel}
        borderRadius="full"
        colorPalette="forest"
        // Chrome and Safari draw their own clear button in search inputs;
        // the one above works in every browser.
        css={{ "&::-webkit-search-cancel-button": { display: "none" } }}
      />
    </InputGroup>
  );
};
