/**
 * The site's two accounts. There is no backend, so a session is only a
 * username in the visitor's localStorage: it decides what the UI shows and
 * never guards anything real.
 */

/** The demo account visitors try the site with. It needs no password. */
export const GUEST_USERNAME = "guest";

/**
 * The site owner, and the author of the published trails. The password is
 * checked against NEXT_PUBLIC_OWNER_PASSWORD_HASH (see lib/ownerPassword.ts).
 */
export const OWNER_USERNAME = "throughthewoods";
