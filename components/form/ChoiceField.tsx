import { Fieldset, SegmentGroup } from "@chakra-ui/react";

type ChoiceFieldProps<Option extends string> = {
  label: string;
  name: string;
  options: readonly Option[];
  /** Nothing is chosen until the visitor picks, so no answer is assumed. */
  defaultValue?: Option;
  error?: string;
};

/**
 * One choice from a short list, as a segmented control. A real radio group
 * underneath: arrow keys move between options and the chosen one submits
 * under `name`. The fieldset's legend names the group for screen readers.
 */
export const ChoiceField = <Option extends string>({
  label,
  name,
  options,
  defaultValue,
  error,
}: ChoiceFieldProps<Option>) => (
  <Fieldset.Root invalid={Boolean(error)} gap="2">
    <Fieldset.Legend fontSize="sm" fontWeight="medium" color="fg">
      {label}
    </Fieldset.Legend>
    <SegmentGroup.Root
      name={name}
      defaultValue={defaultValue}
      size="md"
      width={{ base: "full", sm: "fit-content" }}
      // The error state, drawn the same red as the text fields' underline.
      outline={error ? "1px solid" : undefined}
      outlineColor="border.error"
    >
      {/* The chosen option is drawn inverted (light on dark becomes dark on
          light), clear at a glance without bringing in the accent color. */}
      <SegmentGroup.Indicator bg="fg" />
      {options.map((option) => (
        <SegmentGroup.Item
          key={option}
          value={option}
          flex={{ base: "1", sm: "initial" }}
          _checked={{ color: "bg" }}
        >
          <SegmentGroup.ItemText>{option}</SegmentGroup.ItemText>
          <SegmentGroup.ItemHiddenInput />
        </SegmentGroup.Item>
      ))}
    </SegmentGroup.Root>
    {/* Sized like Field's error text, so every message in the form matches. */}
    <Fieldset.ErrorText fontSize="xs" marginTop="0">
      {error}
    </Fieldset.ErrorText>
  </Fieldset.Root>
);
