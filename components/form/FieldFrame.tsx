import { Field, Text, type FieldRootProps } from "@chakra-ui/react";
import type { ReactNode } from "react";

import { COPY } from "@/data/copy";
import { OptionalMark } from "./OptionalMark";

// The "characters left" note appears once this share of the limit is used,
// so it explains why typing stops without cluttering every field.
const LENGTH_NOTE_FROM = 0.8;

type FieldFrameProps = {
  label: string;
  error?: string;
  helperText?: string;
  isOptional?: boolean;
  /** The current length and the limit, for fields with a maxLength. */
  length?: { current: number; max: number };
  maxWidth?: FieldRootProps["maxWidth"];
  children: ReactNode;
};

/**
 * Label, control, helper text and error for one form field. Field.Root ties
 * them together: the control gets aria-invalid, aria-required, and
 * aria-describedby pointing at the helper and error text.
 */
export const FieldFrame = ({
  label,
  error,
  helperText,
  isOptional = false,
  length,
  maxWidth,
  children,
}: FieldFrameProps) => {
  const showsLengthNote =
    length !== undefined && length.current >= length.max * LENGTH_NOTE_FROM;
  // An error already says what the field needs, so the helper steps aside.
  const shownHelperText = error ? undefined : helperText;

  return (
    <Field.Root invalid={Boolean(error)} required={!isOptional} maxWidth={maxWidth}>
      <Field.Label>
        {label}
        {isOptional && <OptionalMark />}
      </Field.Label>
      {children}
      {(shownHelperText || showsLengthNote) && (
        <Field.HelperText>
          {shownHelperText}
          {showsLengthNote && (
            <Text as="span" display="block">
              {COPY.form.charactersLeft(length.max - length.current)}
            </Text>
          )}
        </Field.HelperText>
      )}
      <Field.ErrorText>{error}</Field.ErrorText>
    </Field.Root>
  );
};
