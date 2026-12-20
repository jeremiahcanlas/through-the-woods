/**
 * Spread onto a link to another site that opens in a new tab. `noopener`
 * keeps the new page from reaching back into this one through
 * `window.opener`; `noreferrer` also leaves this page's URL out of the request.
 */
export const NEW_TAB_LINK_PROPS = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
