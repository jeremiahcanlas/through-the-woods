import { Button, type ButtonProps } from "@chakra-ui/react";

// Ease-out: the fill starts fast and settles gently, so the hover feels
// immediate without snapping.
const FILL_TRANSITION = "transform {durations.slow} {easings.settle}";
// The label switches to the dark color in one step once the fill is under
// it, instead of fading: a fade repaints the label every frame, a switch only
// once. With the easing above, the fill covers 92% of the width by 120ms.
// On the way out the label turns light again at once, while still on the fill.
const LABEL_SWITCH_DELAY = "120ms";
const PRESS_TRANSITION = "transform {durations.faster}";

/**
 * Outline pill button whose fill sweeps in from the left on hover and leaves
 * to the right. The color palette (forest unless set) colors the border, the
 * fill and the label on the fill. Pair with `asChild` to style a link.
 *
 * The fill is a pseudo-element animated with `transform` only, which the
 * browser runs on the GPU without repainting the button on every frame.
 * Chakra's `_hover` only applies on devices that can hover, so touch screens
 * don't get a fill stuck on after a tap; they get the press effect instead.
 */
export const SweepButton = ({
  colorPalette = "forest",
  ...props
}: ButtonProps) => (
  <Button
    variant="outline"
    colorPalette={colorPalette}
    position="relative"
    // Keeps the fill (z-index -1) inside the button, under the label.
    isolation="isolate"
    // Clips the fill to the pill shape.
    overflow="hidden"
    borderRadius="full"
    // The lighter shade keeps the outline above 3:1 on dark and photo
    // backgrounds; the fill stays the solid shade.
    borderColor="colorPalette.fg"
    color="fg"
    letterSpacing="label"
    fontWeight="medium"
    transition={PRESS_TRANSITION}
    _before={{
      content: '""',
      position: "absolute",
      inset: "0",
      zIndex: "-1",
      bg: "colorPalette.solid",
      transform: "scaleX(0)",
      // Shrinking toward the right on the way out...
      transformOrigin: "right",
      transition: FILL_TRANSITION,
    }}
    _hover={{
      bg: "transparent",
      color: "colorPalette.contrast",
      transition: `color 0s ${LABEL_SWITCH_DELAY}, ${PRESS_TRANSITION}`,
      // ...after growing from the left on the way in.
      _before: { transform: "scaleX(1)", transformOrigin: "left" },
    }}
    _active={{ transform: "scale(0.97)" }}
    {...props}
  />
);
