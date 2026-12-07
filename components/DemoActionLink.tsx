"use client";

import type { ButtonProps } from "@chakra-ui/react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

import { useSession } from "@/lib/session";
import { startDemo } from "./startDemo";
import { SweepButton } from "./SweepButton";

type DemoActionLinkProps = {
  href: string;
  size?: ButtonProps["size"];
  children: ReactNode;
};

/**
 * A create or edit action that is also the way into the guest demo. Signed
 * in, it's a plain link. Signed out, the same button signs the visitor in as
 * the guest and then opens the form, so trying a feature never starts with a
 * login screen. The welcome toast and the demo banner say it's a sandbox.
 */
export const DemoActionLink = ({ href, size, children }: DemoActionLinkProps) => {
  const session = useSession();
  const router = useRouter();

  if (session) {
    return (
      <SweepButton asChild size={size}>
        <NextLink href={href}>{children}</NextLink>
      </SweepButton>
    );
  }

  const openInDemo = () => {
    startDemo();
    router.push(href);
  };

  return (
    <SweepButton size={size} onClick={openInDemo}>
      {children}
    </SweepButton>
  );
};
