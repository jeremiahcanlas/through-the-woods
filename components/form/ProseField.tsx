import { Textarea } from "@chakra-ui/react";
import { useState } from "react";

import { FieldFrame } from "./FieldFrame";

type ProseFieldProps = {
  label: string;
  name: string;
  error?: string;
  defaultValue?: string;
  maxLength: number;
  placeholder?: string;
};

/**
 * The write-up, typed in the reading serif at the size the trail page shows
 * it, and kept to the same comfortable line length.
 */
export const ProseField = ({
  label,
  name,
  error,
  defaultValue = "",
  maxLength,
  placeholder,
}: ProseFieldProps) => {
  const [length, setLength] = useState(defaultValue.length);

  return (
    <FieldFrame
      label={label}
      error={error}
      length={{ current: length, max: maxLength }}
      maxWidth="reading"
    >
      <Textarea
        name={name}
        variant="flushed"
        defaultValue={defaultValue}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(event) => setLength(event.currentTarget.value.length)}
        fontFamily="journal"
        fontSize="lg"
        lineHeight="prose"
        minHeight="12rem"
        maxHeight="70vh"
        resize="vertical"
        // Grows with its text where supported (Chromium and Safari 26+);
        // elsewhere it stays at minHeight and can be dragged taller.
        css={{ fieldSizing: "content" }}
      />
    </FieldFrame>
  );
};
