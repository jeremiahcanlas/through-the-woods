import { Input, InputGroup, type InputProps } from "@chakra-ui/react";
import { useState, type ReactNode } from "react";

import { FieldFrame } from "./FieldFrame";

type TextFieldAppearance = "plain" | "display";

const APPEARANCE_STYLES: Record<TextFieldAppearance, InputProps> = {
  plain: {},
  // The trail name, typed in the same serif and near the size it takes as
  // the trail page's title.
  display: {
    fontFamily: "journal",
    fontSize: { base: "2xl", md: "3xl" },
    height: "auto",
    paddingY: "2",
  },
};

type TextFieldProps = {
  label: string;
  name: string;
  error?: string;
  helperText?: string;
  isOptional?: boolean;
  defaultValue?: string;
  maxLength?: number;
  placeholder?: string;
  type?: "text" | "url" | "password";
  autoComplete?: string;
  appearance?: TextFieldAppearance;
  /** Shown inside the field's right edge, like a show-password button. */
  endElement?: ReactNode;
};

/** A labelled one-line text input, with its error and helper text. */
export const TextField = ({
  label,
  name,
  error,
  helperText,
  isOptional,
  defaultValue = "",
  maxLength,
  placeholder,
  type = "text",
  autoComplete,
  appearance = "plain",
  endElement,
}: TextFieldProps) => {
  // Only tracked to show "characters left"; the input keeps its own value.
  const [length, setLength] = useState(defaultValue.length);

  const input = (
    <Input
      name={name}
      type={type}
      variant="flushed"
      defaultValue={defaultValue}
      maxLength={maxLength}
      placeholder={placeholder}
      autoComplete={autoComplete}
      onChange={
        maxLength === undefined
          ? undefined
          : (event) => setLength(event.currentTarget.value.length)
      }
      {...APPEARANCE_STYLES[appearance]}
    />
  );

  return (
    <FieldFrame
      label={label}
      error={error}
      helperText={helperText}
      isOptional={isOptional}
      length={maxLength === undefined ? undefined : { current: length, max: maxLength }}
    >
      {endElement ? <InputGroup endElement={endElement}>{input}</InputGroup> : input}
    </FieldFrame>
  );
};
