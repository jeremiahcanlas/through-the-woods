/**
 * Checks the owner's password against a salted PBKDF2 hash, so the password
 * itself is never in the repo or the shipped JavaScript. The hash still
 * ships to every browser (it's a NEXT_PUBLIC_ variable), so this is not
 * security: it only keeps the password from being read or cheaply guessed,
 * which matters if it's used anywhere else.
 *
 * The stored value is "pbkdf2-sha256:<iterations>:<salt>:<hash>" (base64),
 * made by scripts/hash-owner-password.mjs. It carries its own salt and
 * iteration count, so the script can change them without touching this file.
 */

// Next inlines NEXT_PUBLIC_ variables at build time, and only when written
// out in full like this.
const OWNER_PASSWORD_HASH = process.env.NEXT_PUBLIC_OWNER_PASSWORD_HASH;

const HASH_SCHEME = "pbkdf2-sha256";
// Not "$": Next's .env loader expands "$name" as a variable, which would
// silently eat the fields. Base64 never contains ":".
const FIELD_SEPARATOR = ":";
const BITS_PER_BYTE = 8;

type StoredHash = {
  iterations: number;
  salt: Uint8Array<ArrayBuffer>;
  hash: Uint8Array<ArrayBuffer>;
};

const fromBase64 = (text: string): Uint8Array<ArrayBuffer> =>
  Uint8Array.from(atob(text), (character) => character.charCodeAt(0));

const parseStoredHash = (value: string | undefined): StoredHash | undefined => {
  const [scheme, iterationsText, salt, hash] =
    value?.trim().split(FIELD_SEPARATOR) ?? [];
  const iterations = Number(iterationsText);

  if (scheme !== HASH_SCHEME || !Number.isInteger(iterations) || !salt || !hash) {
    return undefined;
  }

  try {
    return { iterations, salt: fromBase64(salt), hash: fromBase64(hash) };
  } catch {
    // Not valid base64.
    return undefined;
  }
};

const STORED_HASH = parseStoredHash(OWNER_PASSWORD_HASH);

/** False when the env variable is missing or malformed. */
export const isOwnerSignInConfigured = (): boolean => STORED_HASH !== undefined;

const isSameBytes = (first: Uint8Array, second: Uint8Array): boolean =>
  first.length === second.length &&
  first.every((byte, index) => byte === second[index]);

export const verifyOwnerPassword = async (password: string): Promise<boolean> => {
  if (!STORED_HASH) {
    return false;
  }

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt: STORED_HASH.salt,
      iterations: STORED_HASH.iterations,
    },
    key,
    STORED_HASH.hash.length * BITS_PER_BYTE
  );

  return isSameBytes(new Uint8Array(derivedBits), STORED_HASH.hash);
};
