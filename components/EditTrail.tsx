"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { toaster } from "@/components/ui/Toaster";
import { COPY } from "@/data/copy";
import { describePlacement, findTrailPlacement } from "@/lib/mapbox";
import { ROUTES } from "@/lib/routes";
import { canEditTrail, useSession } from "@/lib/session";
import type { TrailFormValues } from "@/lib/trailForm";
import { deleteTrail, saveTrail, useTrail } from "@/lib/trailStore";
import { useHasHydrated } from "@/lib/useHasHydrated";
import { CenteredMessage } from "./CenteredMessage";
import { DeleteTrailButton } from "./form/DeleteTrailButton";
import { TrailForm } from "./form/TrailForm";
import { TrailFormPage } from "./form/TrailFormPage";
import { PageContainer } from "./PageContainer";
import { PageSkeleton } from "./PageSkeleton";
import { SignInRequired } from "./SignInRequired";
import { TrailNotFound } from "./TrailNotFound";

export const EditTrail = ({ id }: { id: string }) => {
  const router = useRouter();
  const session = useSession();
  const trail = useTrail(id);
  const hasHydrated = useHasHydrated();
  // Deleting removes the trail before navigation finishes; this keeps the
  // page from flashing "not found" in between.
  const [isDeleting, setIsDeleting] = useState(false);

  if (!hasHydrated || isDeleting) {
    return (
      <PageContainer>
        <PageSkeleton />
      </PageContainer>
    );
  }

  if (!trail) {
    return (
      <PageContainer>
        <TrailNotFound />
      </PageContainer>
    );
  }

  if (!session) {
    return (
      <PageContainer>
        <SignInRequired />
      </PageContainer>
    );
  }

  if (!canEditTrail(session, trail)) {
    return (
      <PageContainer>
        <CenteredMessage body={COPY.auth.notAuthor} />
      </PageContainer>
    );
  }

  const trailPath = ROUTES.trail(trail.id);

  const updateTrail = async (values: TrailFormValues) => {
    const isSamePlace =
      values.location === trail.location && values.city === trail.city;
    // Keep the pin unless the place changed or the trail never got one; only
    // a new lookup has something to report in the toast.
    const keepsPin = isSamePlace && trail.coordinates !== undefined;
    const placement = keepsPin
      ? undefined
      : await findTrailPlacement(values.location, values.city);
    const coordinates = keepsPin ? trail.coordinates : placement?.coordinates;

    if (!saveTrail({ ...trail, ...values, coordinates })) {
      toaster.create({ type: "error", ...COPY.form.saveFailed });
      return;
    }

    toaster.create({
      type: "success",
      ...COPY.form.updated,
      description: keepsPin ? undefined : describePlacement(placement),
    });
    router.push(trailPath);
  };

  const removeTrail = () => {
    // Set before deleting, so the render the delete triggers shows the
    // skeleton rather than "not found". If the delete fails, React batches
    // both updates from this click into one render, so the form never
    // flickers to the skeleton.
    setIsDeleting(true);

    if (!deleteTrail(trail.id)) {
      setIsDeleting(false);
      toaster.create({ type: "error", ...COPY.form.deleteFailed });
      return;
    }

    toaster.create({ type: "success", ...COPY.form.deleted });
    router.push(ROUTES.trails);
  };

  return (
    <TrailFormPage
      title={COPY.form.editTitle}
      backHref={trailPath}
      backLabel={COPY.form.backToTrail(trail.title)}
    >
      <TrailForm
        initialValues={trail}
        submitLabel={COPY.form.update}
        submittingLabel={COPY.form.updating}
        cancelHref={trailPath}
        onSubmit={updateTrail}
        renderDangerAction={(isSubmitting) => (
          <DeleteTrailButton
            trailTitle={trail.title}
            disabled={isSubmitting}
            onConfirm={removeTrail}
          />
        )}
      />
    </TrailFormPage>
  );
};
