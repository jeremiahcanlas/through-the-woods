import { Link } from "@chakra-ui/react";
import type { ReactNode } from "react";
import { LuArrowUpRight } from "react-icons/lu";

type FooterLinkProps = { href: string; children: ReactNode };

/** A footer link to another site, opened in a new tab. */
export const FooterLink = ({ href, children }: FooterLinkProps) => (
  <Link
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    color="fg"
    gap="0.5"
    textUnderlineOffset="3px"
    transition="color 0.2s"
    _hover={{ color: "forest.400" }}
  >
    {children}
    {/* Marks the link as leaving the site. */}
    <LuArrowUpRight aria-hidden />
  </Link>
);
