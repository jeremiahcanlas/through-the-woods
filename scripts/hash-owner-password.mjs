// Prints the line to put in .env.local for the owner sign-in.
// Usage: node scripts/hash-owner-password.mjs   (then type the password)
// The password is read without echoing, so it isn't left on screen or in the
// shell history. lib/ownerPassword.ts reads the format printed here.
import { pbkdf2Sync, randomBytes } from "node:crypto";

// OWASP's recommendation for PBKDF2-SHA256. Checking it takes a few hundred
// milliseconds in the browser, once per sign-in.
const ITERATIONS = 600_000;
const SALT_BYTES = 16;
const HASH_BYTES = 32;
const MIN_PASSWORD_LENGTH = 12;

const ENTER_KEYS = new Set(["\r", "\n", "\u0004"]);
const CTRL_C = "\u0003";
const BACKSPACE = "\u007f";

const readPasswordSilently = () =>
  new Promise((resolve) => {
    const { stdin, stdout } = process;
    let password = "";

    stdout.write("Owner password: ");
    stdin.setRawMode?.(true);
    stdin.resume();
    stdin.setEncoding("utf8");
    // Typed keys arrive one per event, but piped input arrives as a single
    // chunk ("secret\n"), so each chunk is read character by character.
    const onData = (chunk) => {
      for (const character of chunk) {
        if (ENTER_KEYS.has(character)) {
          stdin.setRawMode?.(false);
          stdin.off("data", onData);
          stdin.pause();
          stdout.write("\n");
          resolve(password);
          return;
        }

        if (character === CTRL_C) {
          process.exit(1);
        } else if (character === BACKSPACE) {
          password = password.slice(0, -1);
        } else {
          password += character;
        }
      }
    };

    stdin.on("data", onData);
  });

const password = await readPasswordSilently();

if (password.length < MIN_PASSWORD_LENGTH) {
  console.error(`Use at least ${MIN_PASSWORD_LENGTH} characters.`);
  process.exit(1);
}

const salt = randomBytes(SALT_BYTES);
const hash = pbkdf2Sync(password, salt, ITERATIONS, HASH_BYTES, "sha256");
const storedHash = [
  "pbkdf2-sha256",
  ITERATIONS,
  salt.toString("base64"),
  hash.toString("base64"),
].join(":");

console.log(`NEXT_PUBLIC_OWNER_PASSWORD_HASH=${storedHash}`);
