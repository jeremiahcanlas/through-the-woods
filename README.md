# Through the Woods

A personal hiking blog: every trail is pinned on an interactive map and has its own page, and a statistics page adds up distance, elevation and time on the trail.

Anyone can try creating, editing and deleting trails (photos included) by selecting **New Trail** or **Edit**. That starts a guest demo with no sign-in, and guest changes are saved only in that visitor's browser.

| Home | Trails |
| --- | --- |
| ![Home page: the site title and tagline over a full-screen mountain photo, with Trails and Stats buttons](docs/screenshots/home.jpg) | ![Trails page in map view: a Tiles / Map toggle above a dark green map, with Joffre Lakes' card open over its pin](docs/screenshots/trails.jpg) |
| **Trail page** | **Statistics** |
| ![Joffre Lakes trail page: place and date above a large serif title, a photo of the turquoise lake, then the write-up beside a list of the trail's figures](docs/screenshots/trail.jpg) | ![Statistics page: every trail drawn as a peak in one mountain range, then the totals, a sentence of comparisons, trail records and bars by difficulty and area](docs/screenshots/statistics.png) |

## Features

- **Trails**: a card grid (`/trails`) or a clustered Mapbox map (`/trails/map`), both filtered by a search on name or area.
- **Trail pages**: a looping photo gallery, the write-up and the trail's figures, with a link to its AllTrails recording.
- **Statistics**: each trail drawn as a peak in one mountain range, plus totals, records and breakdowns by difficulty and area.
- **Create and edit**: one form for both. The location is looked up with Mapbox to place the trail's pin.
- **Photos**: up to 8 per trail. Guest uploads are resized in the browser and stored in IndexedDB.
- **Guest demo**: signed-out visitors who select New Trail or Edit are signed in as the guest. A banner offers **Reset demo**, which restores the published trails.

## Built with

Next.js 16 (App Router), React 19, TypeScript (strict), Chakra UI v3, Mapbox GL JS v3 via react-map-gl v8, ESLint 10. There's no backend and no form, state or date library.

The site was rebuilt in 2026 from a 2021 Next.js 12 app that used Strapi, NextAuth, Redux and Formik.

## Getting started

Requires Node.js 20.9+. `.nvmrc` pins Node 24, which Netlify also reads.

```sh
cp .env.example .env.local   # then add your Mapbox token
npm install
npm run dev                  # http://localhost:3013
```

| Script              | What it does                                |
| ------------------- | ------------------------------------------- |
| `npm run dev`       | Dev server                                  |
| `npm run build`     | Production build                            |
| `npm run start`     | Serves the production build                 |
| `npm run lint`      | ESLint                                      |
| `npm run typecheck` | Generates Next route types, then runs `tsc` |

### Environment

| Variable                          | Used for |
| --------------------------------- | -------- |
| `NEXT_PUBLIC_MAPBOX_TOKEN`        | The map and pin lookups. Without it the map shows a notice and trails save without a pin. The token needs access to the custom style in `MAP_STYLE_URL` (`lib/mapbox.ts`). If it has URL restrictions, list each local address with its port (`npm run dev` uses `localhost:3013`). When Mapbox refuses the token (401 or 403), the map is replaced with a notice linking to the tiles view. |
| `NEXT_PUBLIC_OWNER_PASSWORD_HASH` | Owner sign-in at `/login`. Without it, only the guest demo can sign in. |

To set the owner password, run `node scripts/hash-owner-password.mjs`, type the password (12+ characters), and paste the printed line into `.env.local` and your host's environment variables. `NEXT_PUBLIC_` values are built into the JavaScript, so rebuild after changing them.

### Owner sign-in

`/login` isn't linked anywhere. The owner can edit the trails they wrote (`author` in `data/trails.ts`). Neither sign-in is real authentication: everything runs in the browser, and the password hash ships to every browser, so use a password you don't use elsewhere. Permissions live in `canEditTrail` (`lib/session.ts`).

## Publishing trails

Published trails live in `data/trails.ts`. To publish one, add an entry and deploy. It needs:
- a unique `id`, which becomes `/trails/<id>`;
- `coordinates` as `[longitude, latitude]`;
- an ISO `createdAt`.

The current entries are placeholders.

Put photos in `public/trails/<id>/` and list them on the entry; the first is the cover:

```ts
photos: [
  { kind: "published", src: "/trails/joffre-lakes/upper-lake.jpg", alt: "Upper Joffre Lake under the glacier" },
],
```

A photo by someone else needs a `credit` (`author`, `license`, `licenseUrl` unless public domain, `sourceUrl`). It's shown in the gallery. The sample photos are from Wikimedia Commons (CC BY, CC BY-SA or public domain) and are built with `fromCommons`. Keep their credits if you reuse them.

## How the data works

- `data/trails.ts`: the published trails.
- `lib/trailStore.ts`: layers the visitor's changes from localStorage (saved trails, ids of deleted published trails) over the published ones.
  - Read with `useTrails()` and `useTrail(id)`; write with `saveTrail()`, `deleteTrail()` and `resetTrails()`.
  - Writes return `false` when the browser refuses them.
- `lib/session.ts`: who's signed in, also in localStorage.
- `lib/photoStore.ts`: guest photos in IndexedDB, resized to at most 1600px JPEG on upload. `usePhotoSrc` turns one into an object URL.
- `lib/mapbox.ts`: `findTrailPlacement` looks up a pin with the Search Box API. It ignores matches coarser than a town.

Both stores are built on `createLocalStorageStore` (`useSyncExternalStore`). The server and the first client render see the defaults, so hydration never mismatches. Pages that depend on stored data show a skeleton until `useHasHydrated()` is true.

To add a backend, replace the bodies of `lib/trailStore.ts` and `lib/session.ts`. Components only touch data through their exports.

## Project layout

```
app/          Routes. error.tsx and global-error.tsx are the error boundaries
  trails/(browse)/  Tiles and map views, sharing the search and view toggle
components/   UI
  form/       The create/edit form and its fields
  map/        Mapbox map (client-only)
  photos/     Trail photos and the gallery
  stats/      The statistics page
  trails/     The trails page's views, search and toggle
  ui/         Chakra provider and toaster
data/         Published trails, accounts, all user-facing copy
docs/         README screenshots
lib/          Types, stores, formatting and helpers
public/       Home cover (cover.jpg, encoded copies in cover/) and trail photos (trails/<id>/)
scripts/      hash-owner-password.mjs, generate-cover.mjs
theme.ts      Chakra system: colors, fonts, type and motion tokens, text styles, recipe overrides
types/        css.d.ts: lets `style` set CSS custom properties
```

## Conventions

- **Copy** lives in `data/copy.ts`. **Colors and fonts** come from theme tokens in `theme.ts`. Mapbox paint can't read CSS variables, so it uses `themeColor()`.
- **Theme tokens** in `theme.ts` cover more than color: `letterSpacings.label`, `lineHeights.heading` and `.prose`, `sizes.reading` (65ch), `easings.settle`, and the `journal` and `journalTitle` text styles for the serif headings. Chakra props take them by name (`lineHeight="prose"`), inside longer values as `{durations.moderate}`, and CSS modules as `var(--chakra-easings-settle)`. Use one before writing a raw value, and add one when a second component needs the same value.
- **No inline styles.** Styles go in Chakra props or a component's CSS module; state switches a class or data attribute. The one exception is a CSS custom property for a value only known at build or run time (`style={{ "--cover-placeholder": … }}`), which `types/css.d.ts` makes type-check.
- **Links and redirects** use `ROUTES` (`lib/routes.ts`), never a typed-out path. Links that open another site in a new tab spread `NEW_TAB_LINK_PROPS` (`components/newTabLink.ts`).
- **Dates and numbers** are formatted through `lib/format.ts`, which pins the locale and time zone so server and client render the same text. Distances and heights go through `formatKilometres` and `formatMetres`, so the units read the same everywhere.
- **Forms** are uncontrolled and read with `FormData`. `validateTrailForm` (`lib/trailForm.ts`) checks them, using the limits in `TRAIL_FIELD_LIMITS`. `useFieldErrors` decides when messages show.
- **Trails search and view** live in the URL (`?q=`, `/trails` vs `/trails/map`). The `(browse)` layout calls `connection()` so the server can read the query.
- **Dependencies**: on Mondays Dependabot (`.github/dependabot.yml`) opens one PR with the minor and patch updates and a separate PR for each major. To skip a major, comment `@dependabot ignore this major version` on its PR. `@types/node` majors are skipped on purpose: bump them by hand when `.nvmrc` moves to a new Node. Vulnerabilities show up as Dependabot alerts in the Security tab, with their own fix PRs.
- **Pull requests**, Dependabot's included, run lint, type check and build through the shared PR checks workflow (`.github/workflows/pr-checks.yml`, also from dependency-watch). The same workflow fails a PR that adds a package with a known high or critical vulnerability, and `main` only accepts a merge once both checks pass.
- **Lint and types**: `any` is a lint error. `noUnusedLocals` is off because Next's generated files trip it; ESLint's `no-unused-vars` covers it instead.

## Gotchas

- **`components/ui/EmotionRegistry.tsx`** streams Chakra's styles into `<head>`. Without it, hydration fails.
- **Font variables** (`app/fonts.ts`) must be set on `<html>`. Chakra declares its tokens on `:root`, so a variable set lower down is never seen.
- **`body::after` in `app/globals.css`** is a 1px `backdrop-filter` pixel. Without it, Chrome and Brave on macOS draw darker bands behind photos in production builds. Check a production build on a Mac before removing it.
- **`overflow: clip`, not `hidden`,** around the home header. A `hidden` box becomes a scroll container and freezes the CSS-only parallax.
- **Image qualities** other than the default 75 must be listed in `images.qualities` (`next.config.ts`), or Next refuses them.
- **The home cover** (`public/cover/`) is pre-encoded by `node scripts/generate-cover.mjs` from `public/cover.jpg` and served as plain files in a `<picture>` (AVIF, WebP fallback), not through `next/image`. Through `/_next/image` it was encoded on the first request for each width and format: up to 1.4 s before the first byte in dev and about 0.4 s in production, again after every deploy on Netlify, whose Image CDN also served WebP (236 KB) instead of AVIF (122 KB). Widths and qualities live in `components/coverImage.ts`, which the script reads too; rerun it after changing either or the photo, and commit the output. `public/cover.jpg` is still imported for the build-time blur placeholder, which the header shows blurred behind the photo. `CoverPhoto` (a client component, only for this) keeps the photo transparent until its load event, then fades it in; it also checks `img.complete` on mount, because the photo can finish loading before React hydrates and listens for that event.
- **The owner hash** separates fields with `:`, not `$`, because Next's `.env` loader expands `$name`.
- **Mapbox attribution** is required by its terms. It's restyled in `TrailMap.module.css`; don't hide it.
- **`CLUSTER_COUNT_FONT`** (`components/map/trailMapLayers.ts`) must be a font stack the map style already loads. Update it if the style's fonts change.
- **`npm install` warns `ERESOLVE overriding peer dependency`** three times. ESLint 10 is newer than the versions `eslint-plugin-react`, `-import` and `-jsx-a11y` (bundled by `eslint-config-next`) list as supported. Their rules still run, so the warning is harmless; it goes away once those plugins support ESLint 10.
- **Base map colors** are replaced in code (`components/map/baseMapTheme.ts`), so recoloring those layers in Mapbox Studio has no effect.
