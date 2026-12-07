# Through the Woods

A personal hiking blog. Every trail is pinned on an interactive map and has its own page, and a statistics page adds up the distance, elevation and time on the trail.

It's also a portfolio project: anyone can try the full create, edit and delete flow, photos included, by selecting **New Trail** or **Edit**. That starts a guest demo with no sign-in. Guest changes are saved only in that visitor's browser, so the published trails are never affected.

| Home | Trails |
| --- | --- |
| ![Home page: the site title and tagline over a full-screen mountain photo, with Trails and Stats buttons](docs/screenshots/home.jpg) | ![Trails page in map view: a Tiles / Map toggle above a dark green map, with Joffre Lakes' card open over its pin](docs/screenshots/trails.jpg) |
| **Trail page** | **Statistics** |
| ![Joffre Lakes trail page: place and date above a large serif title, a photo of the turquoise lake, then the write-up beside a list of the trail's figures](docs/screenshots/trail.jpg) | ![Statistics page: every trail drawn as a peak in one mountain range, then the totals, a sentence of comparisons, trail records and bars by difficulty and area](docs/screenshots/statistics.png) |

## Features

- **Trails page**: switches between a grid of trail cards (`/trails`) and a full-width map (`/trails/map`). A search by name or area (location or city) filters both, and the map zooms to the matches.
- **Trail map**: a Mapbox map with clustered pins, recolored to match the site's dark forest theme. Hovering or tapping a pin opens a card with the trail's distance, elevation gain and time.
- **Trail pages**, laid out like a journal entry: place and date, the title, a swipeable photo gallery that loops endlessly in both directions, then the write-up beside the trail's figures (distance, elevation gain, time, route, difficulty, rating) and a link to its AllTrails recording.
- **Statistics**: every trail drawn as a peak in one mountain range (width is distance, height is elevation gain; hover or focus a peak to name it, click to open it), then the totals, a sentence restating them as marathons, CN Towers and days, trail records (longest, biggest climb, longest day, steepest) and bars by difficulty and area. The range rises and the totals count up when the page opens, except for visitors who prefer reduced motion.
- **Create and edit**: one form for both, laid out like the trail page it produces (the name in the title serif, the write-up in the reading serif). Each field says what's wrong right under it, and deleting asks first. The trail's address is looked up with Mapbox's Search Box API to place its pin on the map.
- **Photos**: up to 8 per trail, with credits for photos by other people. Guest uploads are resized in the browser and stored in IndexedDB.
- **Guest demo**: there's no sign-in in the menu. For signed-out visitors, **New Trail** and **Edit** start the demo and open the form (`components/DemoActionLink.tsx`), because a demo works best where the feature is, not behind a login screen. While in the demo, a banner says changes stay in this browser and offers a reset.
- **Home page**: a full-screen photo hero with the menu, a tagline and a CSS-only parallax effect, then a grid of the three most recent trails.

## Try it

Run the site locally (see [Getting started](#getting-started)), open **Trails** and select **New Trail**, or open any trail and select **Edit**. Signed out, either one signs you in as the guest and opens the form: there's no login screen.

- Guests can create trails, and edit or delete any trail, including the published ones.
- While signed in, a "Demo mode" banner says that changes stay in this browser. **Reset demo** in the banner drops them and restores the published trails.
- Create and edit pages opened while signed out offer the demo too, so a shared link still works.

### Owner sign-in

The site owner signs in at `/login`. Nothing links to it, so visitors only see the demo. It needs `NEXT_PUBLIC_OWNER_PASSWORD_HASH` (see [Environment](#environment)); without it, the page says owner sign-in isn't set up. The owner can edit the trails they wrote (`author` in `data/trails.ts`) and sees no demo banner.

Neither sign-in is real authentication. Everything runs in the browser, the session only decides what the UI shows, and the owner's changes are saved in their browser like a guest's. Publishing still means editing `data/trails.ts` (see [Publishing trails](#publishing-trails)). The password is checked against a salted PBKDF2 hash (`lib/ownerPassword.ts`), so the password itself is never in the repo or the shipped JavaScript, but the hash ships to every browser, so pick a password you don't use anywhere else. Who may change what lives in `canEditTrail` (`lib/session.ts`).

## Built with

| | |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack) and React 19 |
| Language | TypeScript 6, in strict mode |
| UI | [Chakra UI v3](https://chakra-ui.com) and React Icons |
| Map | [Mapbox GL JS v3](https://docs.mapbox.com/mapbox-gl-js/) through [react-map-gl v8](https://visgl.github.io/react-map-gl/), and the Mapbox Search Box API |
| Data | Trails in the repo. Visitors' changes in localStorage (through `useSyncExternalStore`), and their photos in IndexedDB |
| Tooling | ESLint 9 (flat config) |

There's no form, state or date library. Forms are read with `FormData` and checked by small typed functions, state lives in two small stores, and dates and durations use the built-in `Intl` formatters.

### History

The site started in 2021 on Next.js 12 (Pages Router), with a Strapi backend, NextAuth, Redux and Formik. Version 0.2 is a rewrite: Next.js 16 with the App Router, Chakra UI v3, and data kept in the repo and the visitor's browser instead of a backend, so the demo needs no server to run. It went from 28 runtime dependencies to 9.

## Getting started

Requires Node.js 20.9 or later. `.nvmrc` pins Node 24, which `nvm use` and Netlify both read; without it, Netlify builds with the Node version saved in the site's settings (16, from the old app), which Next 16 refuses.

```sh
cp .env.example .env.local   # then add your Mapbox token
npm install
node scripts/hash-owner-password.mjs   # optional: the owner sign-in (see Environment)
npm run dev                  # http://localhost:3000
```

| Script              | What it does                                |
| ------------------- | ------------------------------------------- |
| `npm run dev`       | Dev server with hot reload                  |
| `npm run build`     | Production build                            |
| `npm run start`     | Serves the production build                 |
| `npm run lint`      | ESLint (flat config, `eslint.config.mjs`)   |
| `npm run typecheck` | Generates Next route types, then runs `tsc` |

### Environment

| Variable                          | Used for |
| --------------------------------- | -------- |
| `NEXT_PUBLIC_MAPBOX_TOKEN`        | The trails map, and finding the map pin for trails created or edited on the site. Without it, the map shows a notice, and trails still save but get no pin. |
| `NEXT_PUBLIC_OWNER_PASSWORD_HASH` | The owner sign-in at `/login`. Without it, only the guest demo can sign in. |

To set the owner password, run `node scripts/hash-owner-password.mjs`, type the password (at least 12 characters; it isn't shown), and paste the line it prints into `.env.local` and your host's environment variables. The value is `pbkdf2-sha256:<iterations>:<salt>:<hash>`; the fields are split by `:` rather than `$` because Next's `.env` loader would read `$...` as a variable and drop it. `NEXT_PUBLIC_` values are built into the JavaScript, so rebuild (or restart `npm run dev`) after changing it.

The map uses a custom style in the site owner's Mapbox account (`MAP_STYLE_URL` in `lib/mapbox.ts`), so the token needs access to that style. Most of its colors are replaced with the site theme in code (see [Map](#map)), so recoloring it in Mapbox Studio won't show for those layers.

## Publishing trails

The published trails live in `data/trails.ts`. To publish one, add an entry there, then commit and deploy. Give it a unique `id` (it becomes the URL, `/trails/<id>`), `coordinates` as `[longitude, latitude]`, and an ISO `createdAt`. The current entries are approximate placeholders to replace with real hikes, and their photos are stand-ins (see [Sample photos](#sample-photos)).

### Photos

Put a trail's photos in `public/trails/<id>/` and list them on the entry. The first one is the cover:

```ts
photos: [
  { kind: "published", src: "/trails/joffre-lakes/upper-lake.jpg", alt: "Upper Joffre Lake under the glacier" },
  { kind: "published", src: "/trails/joffre-lakes/middle-lake.jpg", alt: "Logs crossing the middle lake" },
],
```

They're served through `next/image`, so resizing and modern formats are handled for you. Write `alt` as a short description of the photo, for screen readers.

Photos show as the cover of the trail's cards, with the name and figures over a dark fade at the bottom. The same card (`TrailCard`) is used on `/trails`, in "Recently added" on the home page and, in its small size, as the map popup. They also make up the swipeable gallery on the trail's page.

A photo taken by someone else needs a `credit`: its author, license (`license`, plus `licenseUrl` unless it's public domain) and `sourceUrl`, the page it came from. The gallery shows it in the photo's corner, with the author linking to the source and the license to its terms. Your own photos need no credit.

### Sample photos

The sample trails' photos are freely licensed ones from [Wikimedia Commons](https://commons.wikimedia.org), under CC BY, CC BY-SA or public domain. `fromCommons` in `data/trails.ts` builds each entry and its credit. They're stored at 1600px wide, with camera metadata removed. CC BY and CC BY-SA require crediting the author, which the gallery does, so keep the credit with any photo you reuse. Replace them with your own photos when you add real hikes.

## How the data works

- `data/trails.ts`: the published trails every visitor sees.
- `lib/trailStore.ts`: layers the visitor's changes from localStorage on top of the published trails (trails they saved, plus the ids of published trails they deleted). Components read trails with `useTrails()` / `useTrail(id)`, and write with `saveTrail()` / `deleteTrail()` / `resetTrails()`. The merged list is built once per stored snapshot and shared by every component. `saveTrail` and `deleteTrail` return `false` when the browser refuses the write (storage full or turned off), and the forms show an error toast instead of moving on.
- `lib/session.ts`: who's signed in (the guest or the owner), also kept in localStorage.
- **Guest photos** (`lib/photoStore.ts`) are kept in IndexedDB, because localStorage only holds a few MB of text. On upload they're shrunk in the browser to at most 1600px and saved as JPEG (`lib/resizePhoto.ts`), so a 6 MB phone photo is stored at about 400 KB. Picked photos stay in form state until submit (`components/form/usePhotoDrafts.ts`), so an abandoned form stores nothing. The trail store deletes uploads that an edit removed, along with deleted trails' photos, and Reset demo clears them all. If a save fails, the photos it just stored are deleted again; the form still holds them, so submitting again stores them again. `usePhotoSrc` turns a stored photo into an object URL for display.
- **Map pins** for trails saved on the site come from Mapbox's Search Box API (`findTrailPlacement` in `lib/mapbox.ts`). It knows parks, lakes and trailheads, unlike the Geocoding API. The query is "location, city", because a bare name often matches a same-named place elsewhere. Matches coarser than a town (district, region, country) are ignored, so a vague location saves without a pin rather than with a wrong one. Fuzzy matches can still miss, so the save toast says where the pin landed. Editing looks the pin up again only when the location or city changes, or the trail has no pin yet.

Both stores come from `createLocalStorageStore` (`lib/localStorageStore.ts`), which uses `useSyncExternalStore`. The server and the first client render always see the default value (published trails, signed out), so the markup never mismatches during hydration. Stored values appear right after. Each store adds one `storage` listener for all its subscribers, so changes in another tab (including `localStorage.clear()`) show up here. Pages that would otherwise flash a "signed out" or "not found" state check `useHasHydrated()` and show a skeleton until then.

When a backend comes back, swap the bodies of `lib/trailStore.ts` and `lib/session.ts`. Their hooks and functions are the only way components touch the data.

## Project layout

```
app/          Routes (App Router). Pages are thin server components. error.tsx and global-error.tsx are the error boundaries
  trails/(browse)/  The trails page's tiles and map views, sharing a layout with the search and view toggle
components/   UI. Client components are marked "use client".
  form/       The shared create/edit trail form, its fields, and useFieldErrors
  map/        Mapbox map, loaded client-side only via next/dynamic
  photos/     Trail photo and gallery components
  stats/      The statistics page: the trail ridgeline, totals, records, comparisons and bar lists
  trails/     The trails page's views, search, view toggle and New Trail button
  ui/         Chakra provider and toaster
data/         Content: published trails, the guest and owner usernames, all user-facing copy, comparison sizes for the stats
docs/         README screenshots (1440x900, from a production build)
lib/          Types, stores, formatting and helpers
public/       Static files: the home cover photo, logos, trail photos (trails/<id>/)
scripts/      hash-owner-password.mjs, which makes the owner sign-in's password hash
theme.ts      Chakra system: brand colors (`forest`), `night`, fonts (`brand`, `journal`)
```

## Conventions

### Code

- **TypeScript** runs with `strict`, `noImplicitReturns` and `noUnusedParameters`, and `any` is a lint error. `noUnusedLocals` is off because Next's generated route validator (`.next/**/types/validator.ts`) trips it. ESLint's `no-unused-vars`, set to error, covers unused locals in our code instead.
- **Copy** lives in `data/copy.ts`, not in components.
- **Colors and fonts** come from theme tokens in `theme.ts` (`forest.500`, `night`, `fonts.brand`). Mapbox layer paint can't read CSS variables, so it uses `themeColor("forest.500")`, which returns a base token's raw hex value.
- **Emotion styles** are streamed into `<head>` by `components/ui/EmotionRegistry.tsx`, which wraps the Chakra provider. Without it, Emotion writes `<style>` tags inline in `<body>` during server rendering and hydration fails. It comes from Chakra's Next.js App Router guide; keep it.
- **Dark only**: `<html className="dark">` is set in `app/layout.tsx`, so there is no color-mode toggle or `next-themes`.
- **Forms** use native `<form>` submission with uncontrolled inputs, read through `FormData`. There is no form library.
  - **Checks** are plain functions that take the `FormData` and return `{ field: message }` for every problem: `validateTrailForm` in `lib/trailForm.ts` (which also returns the typed values), and `getLoginErrors` in `components/LogIn.tsx`. `TRAIL_FIELD_LIMITS` holds the boundaries (lengths, distance 0.1–999 km, elevation 0–9,999 m) for both the inputs' attributes and the checks.
  - **When messages show** is decided by `useFieldErrors` (`components/form/useFieldErrors.ts`): after leaving a field you typed in (not when you only tab through), cleared on the first keystroke that fixes it, and all at once on submit, with focus moved to the first problem. Its blur and change handlers sit on the `<form>`, since those events bubble up from every input.
  - The forms set `noValidate`, so the browser's own bubbles don't appear, but `required` and `maxLength` stay for assistive technology. `FieldFrame` wraps each field in Chakra's `Field.Root`, which links the error text to the input with `aria-describedby` and sets `aria-invalid`.
  - **Area and trailhead** are separate on purpose (`city` and `location` in the data). The area is the short name a trail is shown and grouped under ("Squamish"); the trailhead or park places the pin. The map search sends both (`findTrailPlacement` in `lib/mapbox.ts`), because a trailhead name alone can match the wrong place: "Diamond Head Trailhead, Garibaldi Provincial Park" alone lands on Vancouver Island. Reading the area from the search result instead was tried against the published trails and gave the right town for only 4 of 8, so it's asked for.
  - Most fields are required, so only the optional ones are marked (`OptionalMark`). Difficulty and route start unselected on a new trail, so nothing is assumed.
- **Formatting** goes through `lib/format.ts`, which pins the locale and the UTC time zone so server and client render the same text. Durations use the built-in `Intl.DurationFormat`.
- **Error boundaries**: `app/error.tsx` replaces a page that throws while rendering, inside the layout, with a Try again button (Next 16 passes it `retry`). `app/global-error.tsx` covers the root layout and brings its own `<html>`, provider and fonts (`app/fonts.ts`, shared with the layout). Inside the trail form, `PhotoFieldBoundary` (Next's `catchError`) wraps only the photo field, the part that leans on the most browser APIs: if it throws, everything typed elsewhere stays.
- **Form field underlines** use the `border.field` token (gray.500, about 4:1 on the page) through overrides of the flushed variant in `theme.ts`, because Chakra's default is about 1.4:1 and WCAG asks 3:1 of a control's outline. The overrides change only the resting color, so the focus and error colors still apply.
- **Dark only**: `app/layout.tsx` sets the `dark` class and declares `color-scheme: dark` (the `viewport` export, plus `globals.css`). The class only switches Chakra's tokens; the declaration tells the browser, so automatic dark modes (Chrome's Auto Dark Mode, dark-mode extensions) leave the site's colors alone.
  - **One background shade in Chrome on macOS**: `globals.css` puts a 1px `backdrop-filter` pixel in a corner (`body::after`). Without it, Chrome and Brave on macOS show darker, tile-shaped bands of background behind photos and the stats peaks, only in production builds (the dev server's Next.js badge has the same effect). Don't remove it without checking a production build in Chrome on a Mac.
- **Toasts** are styled in `theme.ts` (`slotRecipes.toast`): one dark panel for every type, told apart by a thin rule on the left (forest for success, red for errors, amber for warnings) and the title in the journal serif. Chakra's default fills each type with a bright color, so the override resets `bg` for each `data-type`. They sit at the bottom right (`components/ui/Toaster.tsx`), clear of the demo banner and header.
- **Links styled as buttons** use Chakra's `asChild` (`<Button asChild><NextLink …/></Button>`), so a button is never nested inside a link.
- **Trails page views** are separate routes, not state: tiles at `/trails` and the map at `/trails/map`. So a view survives a reload, can be shared, and going back from a trail returns to it. They live in the `app/trails/(browse)` route group, whose layout holds the heading, the search, the view toggle (`TrailViewToggle`) and the New Trail button. The group keeps trail pages and the create form out of that layout, and because the search and toggle are in the layout, they aren't remounted when the view changes. The toggle uses `replace`, so switching views doesn't add history entries, and its links keep the URL's query, so the search carries over.
- **Trails search** lives in the URL (`/trails?q=lake`), for the same reasons as the views. `TrailSearchInput` writes it with `history.replaceState` once typing pauses for 200ms (Safari throws after 100 history updates in 10 seconds). Next.js feeds native history updates into `useSearchParams`, so the views re-filter without a server request. Both views and the result count read it through `useSearchedTrails()` (`lib/trailSearch.ts`), where `matchesSearch` checks that every word of the query is in the trail's title, location or city, ignoring case and accents. The layout calls `connection()`, so both views render per request: the server can then read the query and send a search that's already filtered. A prerendered page can't know the query, so its trails would only appear after the page's JavaScript had run. When the trails shown change, `TrailMap` fits the camera to them.

### Map

- **WebGL2** is required by mapbox-gl v3. `TrailMap` checks for it first and shows a notice instead, rather than throwing when WebGL is off.
- **Theming**: the style's own slate-blue colors are swapped for theme colors when it loads (`components/map/baseMapTheme.ts`). Rules match layers by the kind of map data they draw (water, roads, place labels...), not by name, so layers added in Mapbox Studio get themed too. It runs on the first `styledata` event, before anything is drawn, so the original colors never flash. The trail pins and clusters are styled in `trailMapLayers.ts`, and `TrailPopup.tsx` shows the trail's small `TrailCard` as the popup.
- **Attribution**: Mapbox's terms require its logo and the "© Mapbox © OpenStreetMap" credit on the map, so `TrailMap.module.css` restyles them for the dark theme. Don't hide them.
- **Loading** is tuned in a few places:
  - `TrailMap` sets `reuseMaps`, so returning to `/trails/map` moves the existing map into the page instead of building a new one. That skips reloading the style and fonts, and avoids starting another billed Mapbox map session.
  - `fontstackCompositing="server"` has Mapbox's font server merge each label font with its fallback, so each font stack is one download.
  - The cluster counts use a font stack the style already loads (`CLUSTER_COUNT_FONT` in `trailMapLayers.ts`). If you change the style's fonts in Mapbox Studio, update it to match.
  - `TrailMapLoader` preconnects to `api.mapbox.com` while the map's JS chunk (about 500 KB gzipped, almost all mapbox-gl) downloads.

### Images and motion

- **Home cover photo** (`public/cover.jpg`) fills the screen at 55% opacity under a dark gradient (`.scrim` in `components/Header.module.css`) that keeps the heading readable and fades into the page color at the bottom. Under that gradient, quality 60 looks the same as 75, so it's served at 60 (`COVER_QUALITY` in `components/Header.tsx`; every quality used must be listed in `images.qualities` in `next.config.ts`). The file is stored at 1920px wide, which keeps its first optimized request fast; a full-size camera original takes several times longer. It's preloaded, and a blurred placeholder from the build shows until it arrives.
- **Hero parallax** is CSS only (`components/Header.module.css`): a scroll-driven animation, with `view-timeline` on the header and `animation-timeline` on the cover. It needs no JS and runs off the main thread. Browsers without scroll-driven animations, and visitors who prefer reduced motion, get a still cover. Elements around the header use `overflow: clip`, not `hidden`. A `hidden` box is a scroll container, so the timeline would follow that box instead of the page, and the cover would never move.
- **Above-the-fold photos**: the first trail card on `/trails` and the first gallery photo on a trail page are the largest image on screen when those pages open. `TrailPhotoImage`'s `isAboveTheFold` loads them with `loading="eager"` and `fetchPriority="high"`, as Next.js recommends, and every other photo loads lazily. The home cover uses `preload` instead (a `<link>` in `<head>`), Next's suggestion for a hero image.
- **Photo skeletons**: `TrailPhotoImage` shows a skeleton under each trail photo until it has downloaded (or failed), and for uploads until IndexedDB has returned it. It remembers which `src` finished rather than a true/false flag, so a different photo in the same spot starts as a skeleton again. `next/image` fires `onLoad` for photos that finished before hydration too, so cached photos don't get stuck behind one.
- **Photo gallery loop** (`components/photos/useLoopingGallery.ts`): the gallery is a native scroll-snap strip, so swiping, momentum and arrow keys come from the browser. To loop, it gets a copy of the last photo before the first and a copy of the first after the last. When a scroll comes to rest on a copy, it jumps to the real photo, which looks identical. "Comes to rest" is the `scrollend` event, or a 150ms pause in scroll events in Safari before 26.2, which lacks it. The copies are `inert`, so screen readers and Tab skip them. They're only added after hydration: the server can't set a scroll position, so with the front copy in its HTML, the page would open on the last photo.
- **Image formats**: `next/image` serves AVIF to browsers that accept it and WebP otherwise (`images.formats` in `next.config.ts`). At the cover's quality, AVIF is about a third the size of WebP.
- **Fonts** come from `next/font` in `app/fonts.ts`: Syne (`brand`, the site name) and Newsreader (`journal`, page titles, section headings, the statistics page's figures and the form's name and write-up fields). Each sets a CSS variable on `<html>` that a theme font token reads. The variables must be set there even for a font one page uses: Chakra declares its tokens on `:root`, and a CSS variable that refers to another one is resolved where it's declared, so a variable set on a page's wrapper is never seen and the text silently falls back. Newsreader has `preload: false`, so pages that don't use it never download it, and its variable is set on `<html>` even though only some pages use it.
- **Trail ridgeline** (`components/stats/TrailRidge.tsx`): an SVG whose `viewBox` is the total distance across by the tallest climb up, so each peak's path is written in plain km and metres. `preserveAspectRatio="none"` stretches it to any width, and `vector-effect: non-scaling-stroke` keeps the outlines 1.5px while it stretches. Each peak is a link (`<a>` inside SVG), and browsers don't draw a dependable focus ring on those, so the focused peak's stroke turns white and thicker instead.
- **Button hover** (`components/SweepButton.tsx`, used for the home menu, "View All Trails" and "New Trail"): the green fill is a pseudo-element animated with `transform` only, which the browser runs on the GPU. The label switches to dark in one step once the fill covers it (120ms in), instead of fading, because a color fade repaints the label on every frame. A hover costs about 8 paints, against about 60 for the earlier `background-position` sweep. Keep both of those if you change it.
- **Reduced motion**: `app/globals.css` shortens every animation and transition to near zero for visitors who prefer reduced motion.
