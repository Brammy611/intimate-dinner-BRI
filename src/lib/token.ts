import { randomInt } from "node:crypto";

// Tanpa karakter yang mirip (0/O, 1/l/I) agar mudah dibaca bila diketik ulang
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
const LENGTH = 6;

/** Token acak (kriptografis), dijamin tidak bentrok dengan `taken` */
export function newToken(taken: Set<string>): string {
  for (;;) {
    const t = Array.from({ length: LENGTH }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
    if (!taken.has(t)) {
      taken.add(t);
      return t;
    }
  }
}

export function isValidTokenFormat(token: string): boolean {
  return /^[A-Za-z0-9]{6,12}$/.test(token);
}
