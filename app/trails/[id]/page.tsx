import type { Metadata } from "next";

import { TrailDetail } from "@/components/TrailDetail";
import { SAMPLE_TRAILS } from "@/data/trails";

type TrailPageProps = { params: Promise<{ id: string }> };

// Sample trails are prerendered. Trails created in the browser use the same
// route, rendered on demand and filled in from localStorage after hydration.
export const generateStaticParams = () =>
  SAMPLE_TRAILS.map((trail) => ({ id: trail.id }));

export const generateMetadata = async ({
  params,
}: TrailPageProps): Promise<Metadata> => {
  const { id } = await params;
  const sampleTrail = SAMPLE_TRAILS.find((trail) => trail.id === id);

  return sampleTrail ? { title: sampleTrail.title } : {};
};

const TrailPage = async ({ params }: TrailPageProps) => {
  const { id } = await params;

  return <TrailDetail id={id} />;
};

export default TrailPage;
