/**
 * The site's pages, so every link and redirect points at one definition and
 * a renamed route only changes here. Mirrors the folders under app/.
 */
export const ROUTES = {
  home: "/",
  trails: "/trails",
  trailMap: "/trails/map",
  createTrail: "/trails/create",
  statistics: "/statistics",
  trail: (id: string) => `/trails/${id}`,
  editTrail: (id: string) => `/trails/${id}/edit`,
} as const;
