import type { Metadata } from "next";

import { LogIn } from "@/components/LogIn";
import { COPY } from "@/data/copy";

export const metadata: Metadata = { title: COPY.login.title };

const LoginPage = () => <LogIn />;

export default LoginPage;
