import { COPY } from "@/data/copy";

// A fixed locale and time zone keep server-rendered text identical to what
// the browser renders, so dates and numbers never cause hydration mismatches.
const LOCALE = "en-US";
const TIME_ZONE = "UTC";
const MINUTES_PER_HOUR = 60;

const durationFormatter = new Intl.DurationFormat(LOCALE, { style: "long" });
const shortDurationFormatter = new Intl.DurationFormat(LOCALE, {
  style: "narrow",
});

// Totals count up from zero, so they read "0m" rather than going blank.
const totalDurationFormatter = new Intl.DurationFormat(LOCALE, {
  style: "narrow",
  minutesDisplay: "always",
});

const dateFormatter = new Intl.DateTimeFormat(LOCALE, {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: TIME_ZONE,
});

const numberFormatter = new Intl.NumberFormat(LOCALE, {
  maximumFractionDigits: 0,
});

const decimalFormatter = new Intl.NumberFormat(LOCALE, {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

const toHoursAndMinutes = (totalMinutes: number) => {
  const roundedMinutes = Math.max(Math.round(totalMinutes), 0);

  return {
    hours: Math.floor(roundedMinutes / MINUTES_PER_HOUR),
    minutes: roundedMinutes % MINUTES_PER_HOUR,
  };
};

/** "3 hours, 20 minutes", or a "No duration" label for zero. */
export const formatDuration = (totalMinutes: number): string =>
  durationFormatter.format(toHoursAndMinutes(totalMinutes)) ||
  COPY.trail.noDuration;

/** "3h 20m", or a dash for zero. For tight spaces like the map popup. */
export const formatShortDuration = (totalMinutes: number): string =>
  shortDurationFormatter.format(toHoursAndMinutes(totalMinutes)) ||
  COPY.trail.noDurationShort;

/** "26h 25m", always showing minutes, including "0m". For running totals. */
export const formatTotalDuration = (totalMinutes: number): string =>
  totalDurationFormatter.format(toHoursAndMinutes(totalMinutes));

export const formatDate = (isoDate: string): string =>
  dateFormatter.format(new Date(isoDate));

export const formatNumber = (value: number): string =>
  numberFormatter.format(value);

/** "12 km", rounded to whole kilometres. */
export const formatKilometres = (km: number): string => `${formatNumber(km)} km`;

/** "850 m", rounded to whole metres. */
export const formatMetres = (metres: number): string =>
  `${formatNumber(metres)} m`;

/** One decimal place, e.g. "1.7". */
export const formatDecimal = (value: number): string =>
  decimalFormatter.format(value);
