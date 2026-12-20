"use client";

import { useRouter } from "next/navigation";

import { toaster } from "@/components/ui/Toaster";
import { COPY } from "@/data/copy";
import { describePlacement, findTrailPlacement } from "@/lib/mapbox";
import { ROUTES } from "@/lib/routes";
import { useSession } from "@/lib/session";
import type { TrailFormValues } from "@/lib/trailForm";
import { saveTrail } from "@/lib/trailStore";
import { useHasHydrated } from "@/lib/useHasHydrated";
import { TrailForm } from "./form/TrailForm";
import { TrailFormPage } from "./form/TrailFormPage";
import { PageContainer } from "./PageContainer";
import { PageSkeleton } from "./PageSkeleton";
import { SignInRequired } from "./SignInRequired";

export const CreateTrail = () => {
  const router = useRouter();
  const session = useSession();
  const hasHydrated = useHasHydrated();

  if (!hasHydrated) {
    return (
      <PageContainer>
        <PageSkeleton />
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

  const createTrail = async (values: TrailFormValues) => {
    // The map pin is best effort: a location that can't be found still saves.
    const placement = await findTrailPlacement(values.location, values.city);
    const trail = {
      ...values,
      id: crypto.randomUUID(),
      coordinates: placement?.coordinates,
      createdAt: new Date().toISOString(),
      author: session.username,
    };

    if (!saveTrail(trail)) {
      toaster.create({ type: "error", ...COPY.form.saveFailed });
      return;
    }

    toaster.create({
      type: "success",
      ...COPY.form.created,
      description: describePlacement(placement),
    });
    router.push(ROUTES.trail(trail.id));
  };

  return (
    <TrailFormPage
      title={COPY.form.createTitle}
      intro={COPY.form.createIntro}
      backHref={ROUTES.trails}
      backLabel={COPY.trail.backToTrails}
    >
      <TrailForm
        submitLabel={COPY.form.create}
        submittingLabel={COPY.form.creating}
        cancelHref={ROUTES.trails}
        canClear
        onSubmit={createTrail}
      />
    </TrailFormPage>
  );
};
