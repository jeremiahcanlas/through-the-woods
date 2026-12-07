# Review guidance for Through the Woods

A personal hiking blog and portfolio piece: Next.js 16 (App Router), React 19, Chakra UI v3, TypeScript in strict mode and Mapbox. All data lives in the repo and the visitor's browser; there is no backend. Next 16 differs from older versions, so judge Next APIs against the version in `package.json`, not older conventions.

When reviewing, flag:

## Types

- `any`, `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, or non-null assertions (`!`) used to silence the compiler.
- Functions that can fall through to an accidental `undefined` instead of returning a fallback or an explicit `| undefined`.
- Types redeclared by hand when they could be derived from their source (`typeof data[number]`, a library's exported props).
- Type-only imports without `import type`, or `React.` namespace types instead of imported ones (`ReactNode`, `MouseEvent`).

## React and markup

- List keys that are array indexes or fields that can repeat.
- Interactive elements nested in other interactive elements (`<button>` in `<a>`), or block elements inside inline ones.
- External links opening a new tab without `rel="noopener noreferrer"`; `mailto:` or `tel:` links opening a new tab.
- Focus outlines removed without a visible replacement of at least 3:1 contrast.
- Markup that can differ between server and client (hydration mismatches), and any `suppressHydrationWarning` or comment that disables a React lint rule.

## Values and duplication

- Hardcoded colors, spacing or fonts instead of the tokens in `theme.ts`.
- Copy written into components instead of `data/copy.ts`.
- Magic numbers or repeated string literals (ids, storage keys, URLs) that should be one named constant.
- The same markup or logic repeated three or more times.
- Invalid CSS values, which browsers ignore without warning.

## Hygiene

- Unused imports, variables, parameters, files or dependencies, including ones a change orphaned.
- `console.log`, commented-out code, or comments that no longer match the code.
- Comments that explain _what_ instead of _why_, or a missing comment on a non-obvious workaround.
- A new pattern or setup that isn't documented in the README.

Don't flag formatting, or anything ESLint and `tsc` already report: CI runs them on every pull request.
