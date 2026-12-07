/** Field name → message, for the fields of a form that currently have a problem. */
export type FieldErrors<Name extends string> = Partial<Record<Name, string>>;

export const hasErrors = <Name extends string>(errors: FieldErrors<Name>): boolean =>
  Object.values(errors).some(Boolean);
