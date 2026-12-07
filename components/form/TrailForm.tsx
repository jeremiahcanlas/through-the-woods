"use client";

import {
  Button,
  Flex,
  Grid,
  HStack,
  RatingGroup,
  Stack,
} from "@chakra-ui/react";
import NextLink from "next/link";
import { useState, useTransition, type FormEvent, type ReactNode } from "react";

import { toaster } from "@/components/ui/Toaster";
import { COPY } from "@/data/copy";
import {
  DIFFICULTIES,
  MAX_RATING,
  ROUTE_TYPES,
  type TrailPhoto,
} from "@/lib/trail";
import {
  getTrailFormErrors,
  TRAIL_FIELD_LIMITS,
  validateTrailForm,
  type TrailFieldName,
  type TrailFormValues,
} from "@/lib/trailForm";
import { ChoiceField } from "./ChoiceField";
import { DurationField } from "./DurationField";
import { FormSection } from "./FormSection";
import { NumberField } from "./NumberField";
import { OptionalMark } from "./OptionalMark";
import { PhotoField } from "./PhotoField";
import { PhotoFieldBoundary } from "./PhotoFieldBoundary";
import { ProseField } from "./ProseField";
import { TextField } from "./TextField";
import { useFieldErrors } from "./useFieldErrors";
import { usePhotoDrafts } from "./usePhotoDrafts";

const NO_PHOTOS: TrailPhoto[] = [];

const TRAIL_FIELD_NAMES: readonly TrailFieldName[] = [
  "title",
  "location",
  "city",
  "distanceKm",
  "elevationM",
  "durationMinutes",
  "difficulty",
  "routeType",
  "rating",
  "description",
  "allTrailsUrl",
];

type TrailFormProps = {
  /** The trail being edited; left out when creating one. */
  initialValues?: TrailFormValues;
  submitLabel: string;
  submittingLabel: string;
  cancelHref: string;
  /** Offers a button that empties the form (create only). */
  canClear?: boolean;
  onSubmit: (values: TrailFormValues) => Promise<void>;
  /** A destructive action shown apart from the others, like Delete. */
  renderDangerAction?: (isSubmitting: boolean) => ReactNode;
};

/**
 * The create/edit form. Inputs keep their own values and are read with
 * FormData on submit; validateTrailForm checks them, and useFieldErrors
 * decides when each message shows. The browser's own validation bubbles are
 * turned off (noValidate) in favour of messages under each field, but the
 * required and maxLength attributes stay for assistive technology.
 */
export const TrailForm = ({
  initialValues,
  submitLabel,
  submittingLabel,
  cancelHref,
  canClear = false,
  onSubmit,
  renderDangerAction,
}: TrailFormProps) => {
  const [isSubmitting, startSubmitting] = useTransition();
  // Clearing remounts the fields, which puts every input (and the duration
  // slider's own state) back to its starting value in one step.
  const [clearCount, setClearCount] = useState(0);
  const photoDrafts = usePhotoDrafts(initialValues?.photos ?? NO_PHOTOS);
  const fieldErrors = useFieldErrors({
    fieldNames: TRAIL_FIELD_NAMES,
    validate: getTrailFormErrors,
  });
  const { errors } = fieldErrors;
  const limits = TRAIL_FIELD_LIMITS;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const result = validateTrailForm(new FormData(form));

    if (!result.isValid) {
      fieldErrors.reportErrors(form, result.errors);
      return;
    }

    startSubmitting(async () => {
      let photos: TrailPhoto[];

      try {
        photos = await photoDrafts.commitDrafts();
      } catch {
        toaster.create({ type: "error", ...COPY.photos.saveFailed });
        return;
      }

      await onSubmit({ ...result.values, photos });
    });
  };

  const handleClear = () => {
    setClearCount((count) => count + 1);
    fieldErrors.clearErrors();
    photoDrafts.resetDrafts();
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      onBlur={fieldErrors.handleBlur}
      onChange={fieldErrors.handleChange}
    >
      <Stack key={clearCount} gap="14" colorPalette="forest">
        <FormSection title={COPY.form.sections.trail}>
          <TextField
            label={COPY.form.titleLabel}
            name="title"
            appearance="display"
            placeholder={COPY.form.titlePlaceholder}
            maxLength={limits.titleMaxLength}
            defaultValue={initialValues?.title}
            error={errors.title}
          />
          {/* Area first: it's the short name the trail is filed under, and
              the map search adds it to the trailhead, so the trailhead field
              doesn't need the town typed again. */}
          <Grid templateColumns={{ base: "1fr", md: "2fr 3fr" }} gap="7">
            <TextField
              label={COPY.form.cityLabel}
              name="city"
              autoComplete="address-level2"
              placeholder={COPY.form.cityPlaceholder}
              helperText={COPY.form.cityHelper}
              maxLength={limits.cityMaxLength}
              defaultValue={initialValues?.city}
              error={errors.city}
            />
            <TextField
              label={COPY.form.locationLabel}
              name="location"
              placeholder={COPY.form.locationPlaceholder}
              helperText={COPY.form.locationHelper}
              maxLength={limits.locationMaxLength}
              defaultValue={initialValues?.location}
              error={errors.location}
            />
          </Grid>
        </FormSection>

        <FormSection title={COPY.form.sections.hike}>
          <HStack gap="10" wrap="wrap" align="start">
            <NumberField
              label={COPY.form.distanceLabel}
              name="distanceKm"
              unit="km"
              min={limits.distanceMinKm}
              max={limits.distanceMaxKm}
              step={0.1}
              fractionDigits={1}
              defaultValue={initialValues?.distanceKm}
              error={errors.distanceKm}
            />
            <NumberField
              label={COPY.form.elevationLabel}
              name="elevationM"
              unit="m"
              min={0}
              max={limits.elevationMaxM}
              step={10}
              fractionDigits={0}
              defaultValue={initialValues?.elevationM}
              error={errors.elevationM}
            />
          </HStack>
          <DurationField
            name="durationMinutes"
            defaultValue={initialValues?.durationMinutes ?? 0}
          />
          <ChoiceField
            label={COPY.form.difficultyLabel}
            name="difficulty"
            options={DIFFICULTIES}
            defaultValue={initialValues?.difficulty}
            error={errors.difficulty}
          />
          <ChoiceField
            label={COPY.form.routeTypeLabel}
            name="routeType"
            options={ROUTE_TYPES}
            defaultValue={initialValues?.routeType}
            error={errors.routeType}
          />
        </FormSection>

        <FormSection title={COPY.form.sections.writeUp}>
          <RatingGroup.Root
            name="rating"
            count={MAX_RATING}
            defaultValue={initialValues?.rating ?? 0}
            colorPalette="yellow"
            size="lg"
            // Label above the stars, like every other field's.
            display="flex"
            flexDirection="column"
            alignItems="start"
            gap="1.5"
          >
            <RatingGroup.Label fontSize="sm" fontWeight="medium">
              {COPY.form.ratingLabel}
              <OptionalMark />
            </RatingGroup.Label>
            <RatingGroup.HiddenInput />
            <RatingGroup.Control>
              <RatingGroup.Items />
            </RatingGroup.Control>
          </RatingGroup.Root>
          <ProseField
            label={COPY.form.descriptionLabel}
            name="description"
            placeholder={COPY.form.descriptionPlaceholder}
            maxLength={limits.descriptionMaxLength}
            defaultValue={initialValues?.description}
            error={errors.description}
          />
          <TextField
            label={COPY.form.allTrailsLabel}
            name="allTrailsUrl"
            type="url"
            isOptional
            placeholder={COPY.form.allTrailsPlaceholder}
            defaultValue={initialValues?.allTrailsUrl}
            error={errors.allTrailsUrl}
          />
        </FormSection>

        <FormSection title={COPY.form.sections.photos}>
          <PhotoFieldBoundary>
            <PhotoField
              trailTitle={initialValues?.title ?? ""}
              drafts={photoDrafts.drafts}
              isAdding={photoDrafts.isAdding}
              onAddFiles={photoDrafts.addFiles}
              onRemove={photoDrafts.removeDraft}
            />
          </PhotoFieldBoundary>
        </FormSection>

        <Flex
          gap="3"
          wrap="wrap"
          align="center"
          paddingTop="8"
          borderTopWidth="1px"
          borderColor="border.muted"
        >
          <Button
            type="submit"
            size="lg"
            loading={isSubmitting}
            loadingText={submittingLabel}
            disabled={photoDrafts.isAdding}
          >
            {submitLabel}
          </Button>
          <Button asChild size="lg" variant="ghost" colorPalette="gray">
            <NextLink href={cancelHref}>{COPY.form.cancel}</NextLink>
          </Button>
          {canClear && (
            <Button
              size="lg"
              variant="ghost"
              colorPalette="gray"
              disabled={isSubmitting}
              onClick={handleClear}
            >
              {COPY.form.clear}
            </Button>
          )}
          {renderDangerAction && (
            // Pushed to the far end, away from the button pressed most.
            <Flex marginStart={{ base: "0", sm: "auto" }}>
              {renderDangerAction(isSubmitting)}
            </Flex>
          )}
        </Flex>
      </Stack>
    </form>
  );
};
