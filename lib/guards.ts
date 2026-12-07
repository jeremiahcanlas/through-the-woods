export const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export const isOneOf = <Option extends string>(
  options: readonly Option[],
  value: unknown
): value is Option => options.some((option) => option === value);
