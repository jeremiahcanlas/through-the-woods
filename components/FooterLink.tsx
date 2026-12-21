import { Link } from "@chakra-ui/react";
import type { ReactNode } from "react";
import { LuArrowUpRight } from "react-icons/lu";

import { NEW_TAB_LINK_PROPS } from "./newTabLink";

type FooterLinkProps = { href: string; children: ReactNode };

/** A footer link to another site, opened in a new tab. */
export const FooterLink = ({ href, children }: FooterLinkProps) => (
  <Link
    href={href}
    {...NEW_TAB_LINK_PROPS}
    color="fg"
    gap="0.5"
    textUnderlineOffset="3px"
    transition="color {durations.moderate}"
    _hover={{ color: "forest.400" }}
  >
    {children}
    <LuArrowUpRight aria-hidden />
  </Link>
);
