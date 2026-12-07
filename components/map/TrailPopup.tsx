import { Box } from "@chakra-ui/react";
import { Popup } from "react-map-gl/mapbox";

import type { MappedTrail } from "@/lib/trail";
import { SMALL_CARD_WIDTH, TrailCard } from "../TrailCard";

// Keeps the card clear of the ring around the selected pin.
const POPUP_OFFSET = 18;

type TrailPopupProps = { trail: MappedTrail };

/**
 * The hovered or tapped trail's card, shown over the map: the same card as
 * on /trails, in its small size.
 */
export const TrailPopup = ({ trail }: TrailPopupProps) => (
  <Popup
    longitude={trail.coordinates[0]}
    latitude={trail.coordinates[1]}
    offset={POPUP_OFFSET}
    maxWidth="none"
    closeButton={false}
    closeOnClick={false}
    // It opens on hover, so moving focus into it would pull keyboard focus
    // away from the page and draw a focus ring around the title.
    focusAfterOpen={false}
  >
    {/* The shadow lifts the card off the map; on the page it isn't needed. */}
    <Box width={SMALL_CARD_WIDTH} borderRadius="md" boxShadow="lg">
      {/* The popup is on screen the moment it opens, so lazy loading would
          only delay its photo. */}
      <TrailCard trail={trail} size="sm" isAboveTheFold />
    </Box>
  </Popup>
);
