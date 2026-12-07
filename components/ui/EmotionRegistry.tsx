"use client";

import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import { useServerInsertedHTML } from "next/navigation";
import { useState, type ReactNode } from "react";

const CACHE_KEY = "css";

const createStreamingCache = () => {
  const cache = createCache({ key: CACHE_KEY });
  cache.compat = true;

  const insertIntoSheet = cache.insert;
  let pendingNames: string[] = [];

  cache.insert = (...args: Parameters<typeof insertIntoSheet>) => {
    const serialized = args[1];

    if (cache.inserted[serialized.name] === undefined) {
      pendingNames.push(serialized.name);
    }

    return insertIntoSheet(...args);
  };

  const flush = () => {
    const flushedNames = pendingNames;
    pendingNames = [];
    return flushedNames;
  };

  return { cache, flush };
};

/**
 * Without this, Emotion writes <style> tags inline in <body> during server
 * rendering. React then finds a <style> where it expects the first element,
 * and hydration fails. This collects the styles and streams them through
 * Next's useServerInsertedHTML instead (from Chakra's Next.js App Router guide).
 */
export const EmotionRegistry = ({ children }: { children: ReactNode }) => {
  const [{ cache, flush }] = useState(createStreamingCache);

  useServerInsertedHTML(() => {
    const names = flush();

    if (names.length === 0) {
      return null;
    }

    const styles = names.map((name) => cache.inserted[name]).join("");

    return (
      <style
        data-emotion={`${cache.key} ${names.join(" ")}`}
        dangerouslySetInnerHTML={{ __html: styles }}
      />
    );
  });

  return <CacheProvider value={cache}>{children}</CacheProvider>;
};
