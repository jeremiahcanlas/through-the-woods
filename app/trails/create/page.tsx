import type { Metadata } from "next";

import { CreateTrail } from "@/components/CreateTrail";
import { COPY } from "@/data/copy";

export const metadata: Metadata = { title: COPY.form.createTitle };

const CreateTrailPage = () => <CreateTrail />;

export default CreateTrailPage;
