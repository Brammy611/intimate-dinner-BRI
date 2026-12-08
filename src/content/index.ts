import eventJson from "./event.json";
import guestsJson from "./guests.json";
import type { EventContent, Guest } from "./types";

export type { EventContent, Guest, RundownItem } from "./types";

export const event: EventContent = eventJson;
export const guests: Guest[] = guestsJson;

const byToken = new Map(guests.map((g) => [g.token, g]));

/** Token tidak dikenal / kosong → undefined (tampil sapaan umum) */
export function findGuest(token: string | string[] | undefined): Guest | undefined {
  const value = Array.isArray(token) ? token[0] : token;
  if (!value) return undefined;
  return byToken.get(value.trim());
}
