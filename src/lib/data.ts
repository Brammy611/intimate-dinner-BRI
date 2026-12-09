import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { defaultContent, type EventContent, type PublicGuest } from "@/content";
import { getStore } from "@/lib/db";
import { isValidTokenFormat } from "@/lib/token";
import { withDefaults } from "@/lib/validation";

/** Tag cache: dipakai server action admin untuk menyegarkan halaman publik */
export const TAGS = {
  content: "event-content",
  guests: "guests",
} as const;

/**
 * Konten undangan (di-cache; diperbarui saat admin menyimpan).
 * Jika database belum berisi / gagal diakses, pakai konten bawaan.
 */
export async function getEventContent(): Promise<EventContent> {
  "use cache";
  cacheTag(TAGS.content);
  try {
    const stored = await getStore().getContent();
    cacheLife("max");
    return stored ? withDefaults(stored) : defaultContent;
  } catch (err) {
    // Jangan simpan hasil gagal terlalu lama: coba lagi beberapa menit kemudian
    console.error(err);
    cacheLife("minutes");
    return defaultContent;
  }
}

/** Data tamu untuk halaman publik: hanya nama, jabatan, instansi */
export async function getPublicGuest(token: string | undefined): Promise<PublicGuest | null> {
  if (!token || !isValidTokenFormat(token)) return null;
  return getPublicGuestCached(token);
}

async function getPublicGuestCached(token: string): Promise<PublicGuest | null> {
  "use cache";
  cacheTag(TAGS.guests);
  try {
    const g = await getStore().getGuestByToken(token);
    cacheLife("max");
    return g ? { nama: g.nama, jabatan: g.jabatan, instansi: g.instansi } : null;
  } catch (err) {
    console.error(err);
    cacheLife("minutes");
    return null;
  }
}

/** Token semua tamu, untuk prerender /[token] saat build */
export async function listGuestTokens(): Promise<string[]> {
  try {
    return (await getStore().listGuests()).map((g) => g.token);
  } catch {
    return [];
  }
}

export async function markGuestOpened(token: string) {
  try {
    await getStore().markOpened(token);
  } catch (err) {
    console.error(err);
  }
}
