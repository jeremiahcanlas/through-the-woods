import { COPY } from "@/data/copy";
import { hasErrors, type FieldErrors } from "./fieldErrors";
import { formatNumber } from "./format";
import { isDifficulty, isRouteType, MAX_RATING, type Trail } from "./trail";

export type TrailFormValues = Pick<
  Trail,
  | "title"
  | "location"
  | "city"
  | "description"
  | "difficulty"
  | "routeType"
  | "rating"
  | "distanceKm"
  | "elevationM"
  | "durationMinutes"
  | "allTrailsUrl"
  | "photos"
>;

/** Everything the form submits as inputs; photos come from component state. */
export type TrailFieldValues = Omit<TrailFormValues, "photos">;

export type TrailFieldName = keyof TrailFieldValues;

/**
 * The form's boundaries, shared by the inputs (maxLength, min, max) and the
 * checks below so the two can't drift apart.
 */
export const TRAIL_FIELD_LIMITS = {
  titleMaxLength: 30,
  locationMaxLength: 40,
  cityMaxLength: 20,
  descriptionMaxLength: 5000,
  distanceMinKm: 0.1,
  distanceMaxKm: 999,
  elevationMaxM: 9999,
  durationMaxMinutes: 12 * 60,
} as const;

const ALLTRAILS_HOST = /(^|\.)alltrails\.[a-z]+$/;
const ALLTRAILS_RECORDING_PATH = "/explore/recording/";

const isAllTrailsRecordingUrl = (text: string): boolean => {
  if (!URL.canParse(text)) {
    return false;
  }

  const url = new URL(text);

  return (
    (url.protocol === "https:" || url.protocol === "http:") &&
    ALLTRAILS_HOST.test(url.hostname) &&
    url.pathname.startsWith(ALLTRAILS_RECORDING_PATH) &&
    url.pathname.length > ALLTRAILS_RECORDING_PATH.length
  );
};

const readText = (formData: FormData, name: TrailFieldName): string => {
  const value = formData.get(name);

  return typeof value === "string" ? value.trim() : "";
};

/** Undefined for an empty or unreadable entry, so "missing" can be reported. */
const readNumber = (
  formData: FormData,
  name: TrailFieldName
): number | undefined => {
  const text = readText(formData, name);
  const value = Number(text);

  return text !== "" && Number.isFinite(value) ? value : undefined;
};

const isBetween = (value: number, min: number, max: number): boolean =>
  value >= min && value <= max;

type TrailFormResult =
  | { isValid: true; values: TrailFieldValues }
  | { isValid: false; errors: FieldErrors<TrailFieldName> };

/** Reads and checks the form's inputs; values only when everything passes. */
export const validateTrailForm = (formData: FormData): TrailFormResult => {
  const errors: FieldErrors<TrailFieldName> = {};
  const messages = COPY.form.errors;
  const limits = TRAIL_FIELD_LIMITS;

  const title = readText(formData, "title");
  const location = readText(formData, "location");
  const city = readText(formData, "city");
  const description = readText(formData, "description");
  const difficulty = readText(formData, "difficulty");
  const routeType = readText(formData, "routeType");
  const distanceKm = readNumber(formData, "distanceKm");
  const elevationM = readNumber(formData, "elevationM");
  const allTrailsUrl = readText(formData, "allTrailsUrl");
  // Both controls only produce values in range; anything else means unset.
  const rating = readNumber(formData, "rating") ?? 0;
  const durationMinutes = readNumber(formData, "durationMinutes") ?? 0;

  if (!title) {
    errors.title = messages.titleMissing;
  }
  if (!city) {
    errors.city = messages.cityMissing;
  }
  if (!location) {
    errors.location = messages.locationMissing;
  }
  if (!description) {
    errors.description = messages.descriptionMissing;
  }

  if (distanceKm === undefined) {
    errors.distanceKm = messages.distanceMissing;
  } else if (!isBetween(distanceKm, limits.distanceMinKm, limits.distanceMaxKm)) {
    errors.distanceKm = messages.distanceRange(
      limits.distanceMinKm,
      limits.distanceMaxKm
    );
  }

  if (elevationM === undefined) {
    errors.elevationM = messages.elevationMissing;
  } else if (!isBetween(elevationM, 0, limits.elevationMaxM)) {
    errors.elevationM = messages.elevationRange(formatNumber(limits.elevationMaxM));
  }

  if (!isDifficulty(difficulty)) {
    errors.difficulty = messages.difficultyMissing;
  }
  if (!isRouteType(routeType)) {
    errors.routeType = messages.routeTypeMissing;
  }
  if (allTrailsUrl && !isAllTrailsRecordingUrl(allTrailsUrl)) {
    errors.allTrailsUrl = messages.allTrailsInvalid;
  }

  // The repeated checks narrow the types for TypeScript; `errors` already
  // holds a message for each of them.
  if (
    hasErrors(errors) ||
    distanceKm === undefined ||
    elevationM === undefined ||
    !isDifficulty(difficulty) ||
    !isRouteType(routeType)
  ) {
    return { isValid: false, errors };
  }

  return {
    isValid: true,
    values: {
      title,
      location,
      city,
      description,
      difficulty,
      routeType,
      rating: isBetween(rating, 0, MAX_RATING) ? rating : 0,
      distanceKm,
      elevationM,
      durationMinutes,
      allTrailsUrl: allTrailsUrl || undefined,
    },
  };
};

export const getTrailFormErrors = (
  formData: FormData
): FieldErrors<TrailFieldName> => {
  const result = validateTrailForm(formData);

  return result.isValid ? {} : result.errors;
};
