import type { EventContent, Guest, GuestInput } from "@/content";

export type NewGuest = GuestInput & { token: string };

/** Penyimpanan data: Supabase (produksi) atau file lokal (dev tanpa Supabase) */
export interface Store {
  kind: "supabase" | "local";
  getContent(): Promise<unknown | null>;
  saveContent(content: EventContent): Promise<void>;
  listGuests(): Promise<Guest[]>;
  getGuestByToken(token: string): Promise<Guest | null>;
  insertGuests(rows: NewGuest[]): Promise<void>;
  updateGuest(id: string, patch: Partial<NewGuest>): Promise<void>;
  deleteGuests(ids: string[]): Promise<void>;
  /** Catat waktu link pertama kali dibuka (hanya jika belum tercatat) */
  markOpened(token: string): Promise<void>;
}
