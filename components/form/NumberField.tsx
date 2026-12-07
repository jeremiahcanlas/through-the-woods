import { InputGroup, NumberInput } from "@chakra-ui/react";

import { FieldFrame } from "./FieldFrame";

type NumberFieldProps = {
  label: string;
  name: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  /** Decimal places allowed: 1 for kilometres, 0 for metres. */
  fractionDigits: number;
  defaultValue?: number;
  error?: string;
};

export const NumberField = ({
  label,
  name,
  unit,
  min,
  max,
  step,
  fractionDigits,
  defaultValue,
  error,
}: NumberFieldProps) => (
  <FieldFrame label={label} error={error} maxWidth="40">
    <NumberInput.Root
      name={name}
      min={min}
      max={max}
      step={step}
      defaultValue={defaultValue === undefined ? undefined : String(defaultValue)}
      // Grouping would submit "1,000", which Number() can't parse.
      formatOptions={{ useGrouping: false, maximumFractionDigits: fractionDigits }}
      // Out-of-range values stay as typed, so the form can say what's wrong
      // instead of quietly changing 1500 km into 999.
      clampValueOnBlur={false}
      variant="flushed"
    >
      <InputGroup endElement={unit} endElementProps={{ color: "fg.muted" }}>
        <NumberInput.Input />
      </InputGroup>
    </NumberInput.Root>
  </FieldFrame>
);
