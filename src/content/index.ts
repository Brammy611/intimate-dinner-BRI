import defaultContentJson from "./default-content.json";
import seedGuestsJson from "./seed-guests.json";
import type { EventContent, GuestInput } from "./types";

export type {
  EventContent,
  Guest,
  GuestInput,
  PublicGuest,
  RundownItem,
} from "./types";

/** Konten bawaan: dipakai sebagai seed dan cadangan jika database kosong/tidak tersedia */
export const defaultContent: EventContent = defaultContentJson;

/** Contoh tamu untuk seed awal */
export const seedGuests: (GuestInput & { token: string })[] = seedGuestsJson.map((g) => ({
  token: g.token,
  nama: g.nama,
  jabatan: ("jabatan" in g && g.jabatan) || null,
  instansi: g.instansi ?? null,
  no_hp: null,
}));
