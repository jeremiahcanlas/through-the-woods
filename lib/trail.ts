import { COPY } from "@/data/copy";
import { isCoordinates, type Coordinates } from "./geo";
import { isOneOf, isRecord } from "./guards";

export const DIFFICULTIES = ["Easy", "Moderate", "Hard"] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

export const ROUTE_TYPES = ["Loop", "Out & Back", "Point to Point"] as const;
export type RouteType = (typeof ROUTE_TYPES)[number];

export const MAX_RATING = 5;
export const MAX_PHOTOS_PER_TRAIL = 8;

/** Who took a published photo and its license, shown with the photo. */
export type PhotoCredit = {
  author: string;
  /** Short license name, e.g. "CC BY-SA 4.0". */
  license: string;
  /** Missing for public-domain photos. */
  licenseUrl?: string;
  /** The photo's page where it was found, e.g. on Wikimedia Commons. */
  sourceUrl: string;
};

/** A photo shipped with the site, under public/. */
export type PublishedPhoto = {
  kind: "published";
  src: string;
  alt: string;
  /** For photos by someone else; the site owner's own photos need none. */
  credit?: PhotoCredit;
};

/** A photo a guest uploaded, kept in this browser's IndexedDB under `id`. */
export type UploadedPhoto = { kind: "uploaded"; id: string; alt: string };

export type TrailPhoto = PublishedPhoto | UploadedPhoto;

export type Trail = {
  id: string;
  title: string;
  /** Address or place name used to find the trail on the map. */
  location: string;
  city: string;
  description: string;
  difficulty: Difficulty;
  routeType: RouteType;
  rating: number;
  distanceKm: number;
  elevationM: number;
  durationMinutes: number;
  allTrailsUrl?: string;
  /** The first photo is the cover. */
  photos?: TrailPhoto[];
  /** Map position; missing when the location couldn't be looked up. */
  coordinates?: Coordinates;
  /** ISO 8601 timestamp. */
  createdAt: string;
  /** Username of the account that posted the trail. */
  author: string;
};

export type MappedTrail = Trail & { coordinates: Coordinates };

export const isMapped = (trail: Trail): trail is MappedTrail =>
  trail.coordinates !== undefined;

export const isDifficulty = (value: unknown): value is Difficulty =>
  isOneOf(DIFFICULTIES, value);

export const isRouteType = (value: unknown): value is RouteType =>
  isOneOf(ROUTE_TYPES, value);

const isPhotoCredit = (value: unknown): value is PhotoCredit =>
  isRecord(value) &&
  typeof value.author === "string" &&
  typeof value.license === "string" &&
  (value.licenseUrl === undefined || typeof value.licenseUrl === "string") &&
  typeof value.sourceUrl === "string";

const isTrailPhoto = (value: unknown): value is TrailPhoto =>
  isRecord(value) &&
  typeof value.alt === "string" &&
  ((value.kind === "published" &&
    typeof value.src === "string" &&
    (value.credit === undefined || isPhotoCredit(value.credit))) ||
    (value.kind === "uploaded" && typeof value.id === "string"));

export const isTrail = (value: unknown): value is Trail =>
  isRecord(value) &&
  typeof value.id === "string" &&
  typeof value.title === "string" &&
  typeof value.location === "string" &&
  typeof value.city === "string" &&
  typeof value.description === "string" &&
  isDifficulty(value.difficulty) &&
  isRouteType(value.routeType) &&
  typeof value.rating === "number" &&
  typeof value.distanceKm === "number" &&
  typeof value.elevationM === "number" &&
  typeof value.durationMinutes === "number" &&
  (value.allTrailsUrl === undefined ||
    typeof value.allTrailsUrl === "string") &&
  (value.coordinates === undefined || isCoordinates(value.coordinates)) &&
  (value.photos === undefined ||
    (Array.isArray(value.photos) && value.photos.every(isTrailPhoto))) &&
  typeof value.createdAt === "string" &&
  typeof value.author === "string";

export const sortNewestFirst = (trails: Trail[]): Trail[] =>
  trails.toSorted((first, second) =>
    second.createdAt.localeCompare(first.createdAt)
  );

export const getUploadedPhotoIds = (trail: Trail | undefined): string[] =>
  (trail?.photos ?? []).flatMap((photo) =>
    photo.kind === "uploaded" ? [photo.id] : []
  );

/** Stable React key: published photos are unique by path, uploads by id. */
export const getPhotoKey = (photo: TrailPhoto): string =>
  photo.kind === "published" ? photo.src : photo.id;

/** Uploads have no alt text of their own, so fall back to the trail title. */
export const getPhotoAlt = (
  trailTitle: string,
  photo: TrailPhoto,
  index: number
): string => photo.alt || COPY.photos.alt(trailTitle, index + 1);
