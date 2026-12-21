import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";
import { numberInputAnatomy, toastAnatomy } from "@chakra-ui/react/anatomy";

// The dark panel every toast shares. The default recipe colors each type
// with more specific selectors, so each type has to set it again.
const TOAST_PANEL = { bg: "gray.900", color: "fg" };

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        forest: {
          50: { value: "#e8f5ee" },
          100: { value: "#c9e7d6" },
          200: { value: "#a3d6b9" },
          300: { value: "#74c19a" },
          400: { value: "#52a57f" },
          500: { value: "#40916c" },
          600: { value: "#367d5d" },
          700: { value: "#2d6a4f" },
          800: { value: "#1f4a37" },
          900: { value: "#143024" },
          950: { value: "#0b1c15" },
        },
        night: { value: "#0e1117" },
      },
      fonts: {
        // --font-syne is set on <html> by next/font in app/layout.tsx.
        brand: { value: "var(--font-syne), sans-serif" },
        // A book serif for trail titles and the statistics page's figures
        // and headings (--font-newsreader is set in app/layout.tsx).
        journal: { value: "var(--font-newsreader), Georgia, serif" },
      },
      letterSpacings: {
        // The small spaced-out text of buttons, toggles and status lines.
        label: { value: "1px" },
      },
      lineHeights: {
        // Large headings set close: the home hero and section headings.
        heading: { value: "1.1" },
        // A trail's write-up, on its page and in the form.
        prose: { value: "1.7" },
      },
      sizes: {
        // About 65 characters a line, a comfortable reading length.
        reading: { value: "65ch" },
      },
      easings: {
        // Starts fast and settles gently: hover fills, the card photo zoom
        // and the statistics ridge rising.
        settle: { value: "cubic-bezier(0.22, 1, 0.36, 1)" },
      },
    },
    textStyles: {
      // The book serif for titles and figures (see fonts.journal).
      journal: { value: { fontFamily: "journal", fontWeight: "medium" } },
      // A page's h1 in the serif: the trail page and the forms.
      journalTitle: {
        value: { fontFamily: "journal", fontWeight: "medium", lineHeight: "1.05" },
      },
    },
    semanticTokens: {
      colors: {
        forest: {
          solid: { value: "{colors.forest.500}" },
          contrast: { value: "{colors.black}" },
          fg: { value: "{colors.forest.400}" },
          muted: { value: "{colors.forest.900}" },
          subtle: { value: "{colors.forest.950}" },
          emphasized: { value: "{colors.forest.800}" },
          focusRing: { value: "{colors.forest.500}" },
        },
        border: {
          // The underline of a flushed form field. Chakra's default ("border",
          // gray.800) is about 1.4:1 on the dark page; gray.500 is about 4:1,
          // above the 3:1 that WCAG asks of a control's outline.
          field: { value: "{colors.gray.500}" },
        },
      },
    },
    // Only the underline color changes. The variants' focus and invalid
    // colors use more specific selectors, so they still win over it.
    recipes: {
      input: {
        variants: { variant: { flushed: { borderBottomColor: "border.field" } } },
      },
      textarea: {
        variants: { variant: { flushed: { borderBottomColor: "border.field" } } },
      },
    },
    slotRecipes: {
      numberInput: {
        // A slot recipe override has to name its parts.
        slots: numberInputAnatomy.keys(),
        variants: {
          variant: { flushed: { input: { borderBottomColor: "border.field" } } },
        },
      },
      // A note in the margin rather than a colored banner: one dark panel for
      // every kind of toast, told apart by a thin rule on its left edge, with
      // the title in the journal serif like the site's headings.
      toast: {
        slots: toastAnatomy.keys(),
        base: {
          root: {
            gap: "0",
            paddingY: "3.5",
            paddingStart: "5",
            paddingEnd: "10",
            ...TOAST_PANEL,
            borderWidth: "1px",
            borderColor: "gray.800",
            borderInlineStartWidth: "3px",
            borderInlineStartColor: "var(--toast-accent)",
            borderRadius: "md",
            boxShadow: "0 12px 32px -8px {colors.black/70}",
            "--toast-accent": "colors.gray.500",
            // The default recipe fills these with bright green, red and
            // orange; the panel stays dark and only the rule changes.
            "&[data-type=success]": {
              ...TOAST_PANEL,
              "--toast-accent": "colors.forest.400",
            },
            "&[data-type=error]": {
              ...TOAST_PANEL,
              "--toast-accent": "colors.red.400",
            },
            "&[data-type=warning]": {
              ...TOAST_PANEL,
              "--toast-accent": "colors.orange.300",
            },
          },
          title: {
            textStyle: "journal",
            fontSize: "lg",
            lineHeight: "shorter",
          },
          description: {
            display: "block",
            marginTop: "1",
            color: "fg.muted",
            opacity: "1",
            lineHeight: "moderate",
          },
          closeTrigger: {
            top: "2",
            insetEnd: "2",
            color: "fg.muted",
            _hover: { color: "fg", bg: "gray.800" },
          },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);

/**
 * The raw value of a color token, such as "forest.500" or "gray.700", for
 * places that can't read Chakra's CSS variables, like Mapbox layer paint.
 * Only base tokens have raw values; semantic ones ("fg.muted") are variables.
 */
export const themeColor = (token: string): string => {
  const value: unknown = system.token(`colors.${token}`);

  if (typeof value !== "string" || value.startsWith("var(")) {
    throw new Error(`"${token}" is not a base color token`);
  }

  return value;
};
