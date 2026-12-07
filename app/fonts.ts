import { Newsreader, Syne } from "next/font/google";

// Shared by the root layout and global-error, which renders its own <html>
// in place of the layout and so has to set the font variables itself.

const syne = Syne({ subsets: ["latin"], variable: "--font-syne" });

// The journal serif for titles and headings (not used on the home page).
// Its variable goes on <html>: Chakra's font token is declared on :root, and
// a CSS variable that refers to another one resolves where it's declared, so
// a variable set lower down is never seen. Not preloaded, so the home page
// doesn't download it; the browser fetches it when a page first renders text
// in it.
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  preload: false,
});

/** The class names that set both font variables, for the <html> element. */
export const FONT_VARIABLES = `${syne.variable} ${newsreader.variable}`;
