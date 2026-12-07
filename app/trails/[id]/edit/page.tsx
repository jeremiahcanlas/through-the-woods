import type { Metadata } from "next";

import { EditTrail } from "@/components/EditTrail";
import { COPY } from "@/data/copy";

export const metadata: Metadata = { title: COPY.form.editTitle };

type EditTrailPageProps = { params: Promise<{ id: string }> };

const EditTrailPage = async ({ params }: EditTrailPageProps) => {
  const { id } = await params;

  return <EditTrail id={id} />;
};

export default EditTrailPage;
