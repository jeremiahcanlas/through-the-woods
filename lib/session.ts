import { GUEST_USERNAME, OWNER_USERNAME } from "@/data/accounts";
import { isRecord } from "./guards";
import { createLocalStorageStore } from "./localStorageStore";
import { verifyOwnerPassword } from "./ownerPassword";
import type { Trail } from "./trail";

const STORAGE_KEY = "through-the-woods:session";

export type Session = { username: string };

const parseSession = (stored: unknown): Session | null | undefined =>
  isRecord(stored) && typeof stored.username === "string"
    ? { username: stored.username }
    : undefined;

const sessionStore = createLocalStorageStore<Session | null>(
  STORAGE_KEY,
  null,
  parseSession
);

/**
 * The signed-in account, or null. This only decides what the UI shows: it is
 * not authentication, since everything runs in the browser.
 */
export const useSession = (): Session | null => sessionStore.useValue();

const startSession = (username: string): Session => {
  const session = { username };
  sessionStore.write(session);

  return session;
};

/** Signs in to the guest demo, which needs no password. */
export const signInAsGuest = (): Session => startSession(GUEST_USERNAME);

/** Returns the owner's session, or undefined when the credentials don't match. */
export const signInAsOwner = async (
  username: string,
  password: string
): Promise<Session | undefined> => {
  if (username !== OWNER_USERNAME || !(await verifyOwnerPassword(password))) {
    return undefined;
  }

  return startSession(OWNER_USERNAME);
};

export const signOut = () => sessionStore.clear();

export const isGuest = (session: Session | null): boolean =>
  session?.username === GUEST_USERNAME;

/**
 * Guests may change any trail so recruiters can try the full CRUD flow: their
 * changes only live in their own browser, so the real trails are never at risk.
 */
export const canEditTrail = (session: Session | null, trail: Trail): boolean =>
  isGuest(session) || session?.username === trail.author;
