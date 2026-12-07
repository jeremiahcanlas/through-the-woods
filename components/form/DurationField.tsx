import { Slider, Text } from "@chakra-ui/react";
import { useState } from "react";

import { COPY } from "@/data/copy";
import { formatDuration } from "@/lib/format";
import { TRAIL_FIELD_LIMITS } from "@/lib/trailForm";
import { OptionalMark } from "./OptionalMark";

const DURATION_STEP_MINUTES = 1;

type DurationFieldProps = {
  name: string;
  defaultValue: number;
};

/**
 * The duration slider, with its value written out as "3h 20m". It is
 * controlled only so that text can follow the thumb; the state lives here
 * rather than in the form, so dragging re-renders this field alone. The form
 * still reads the value from the slider's hidden input on submit.
 */
export const DurationField = ({ name, defaultValue }: DurationFieldProps) => {
  const [minutes, setMinutes] = useState(defaultValue);

  return (
    <Slider.Root
      name={name}
      min={0}
      max={TRAIL_FIELD_LIMITS.durationMaxMinutes}
      step={DURATION_STEP_MINUTES}
      value={[minutes]}
      onValueChange={(details) => setMinutes(details.value[0] ?? 0)}
      colorPalette="forest"
      maxWidth="md"
    >
      <Slider.Label>
        {COPY.form.durationLabel}
        <OptionalMark />
      </Slider.Label>
      <Slider.Control>
        <Slider.Track>
          <Slider.Range />
        </Slider.Track>
        <Slider.Thumbs />
      </Slider.Control>
      <Text>{formatDuration(minutes)}</Text>
    </Slider.Root>
  );
};
