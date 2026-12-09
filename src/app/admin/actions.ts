"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { TAGS } from "@/lib/data";
import { getStore } from "@/lib/db";
import { checkPassword, createSession, destroySession, isAdminConfigured } from "@/lib/session";
import { newToken } from "@/lib/token";
import { parseContent, parseGuestInput, ValidationError } from "@/lib/validation";

export type ActionResult = { ok: true; message?: string } | { ok: false; error: string };

async function run(fn: () => Promise<string | void>): Promise<ActionResult> {
  await requireAdmin();
  try {
    const message = await fn();
    return { ok: true, message: message ?? undefined };
  } catch (err) {
    if (err instanceof ValidationError) return { ok: false, error: err.message };
    console.error(err);
    // Hanya admin yang sudah login yang melihat pesan ini, jadi detail error aman ditampilkan
    const detail = err instanceof Error ? err.message : String(err);
    return { ok: false, error: `Gagal menyimpan: ${detail}` };
  }
}

/* ---------- Login ---------- */

export async function login(_prev: string | null, formData: FormData): Promise<string | null> {
  if (!isAdminConfigured()) {
    return "ADMIN_PASSWORD dan SESSION_SECRET belum diisi di .env.local";
  }
  const password = String(formData.get("password") ?? "");
  if (!checkPassword(password)) {
    // Perlambat tebakan beruntun
    await new Promise((r) => setTimeout(r, 800));
    return "Kata sandi salah";
  }
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

/* ---------- Tamu ---------- */

export async function createGuest(input: unknown): Promise<ActionResult> {
  return run(async () => {
    const guest = parseGuestInput(input);
    const store = getStore();
    const taken = new Set((await store.listGuests()).map((g) => g.token));
    await store.insertGuests([{ ...guest, token: newToken(taken) }]);
    updateTag(TAGS.guests);
    return `${guest.nama} ditambahkan`;
  });
}

export async function updateGuest(id: string, input: unknown): Promise<ActionResult> {
  return run(async () => {
    if (typeof id !== "string" || !id) throw new ValidationError("Tamu tidak valid");
    await getStore().updateGuest(id, parseGuestInput(input));
    updateTag(TAGS.guests);
    return "Perubahan disimpan";
  });
}

export async function deleteGuests(ids: string[]): Promise<ActionResult> {
  return run(async () => {
    if (!Array.isArray(ids) || ids.some((id) => typeof id !== "string")) {
      throw new ValidationError("Tamu tidak valid");
    }
    await getStore().deleteGuests(ids);
    updateTag(TAGS.guests);
    return `${ids.length} tamu dihapus`;
  });
}

/** Buat token baru (link lama tidak berlaku lagi) */
export async function regenerateToken(id: string): Promise<ActionResult> {
  return run(async () => {
    const store = getStore();
    const taken = new Set((await store.listGuests()).map((g) => g.token));
    await store.updateGuest(id, { token: newToken(taken) });
    updateTag(TAGS.guests);
    return "Link baru dibuat";
  });
}

/**
 * Impor dari CSV. Tamu dengan nama yang sama diperbarui (token lama dipertahankan
 * agar link yang sudah dikirim tetap berlaku); nama baru mendapat token baru.
 */
export async function importGuests(rows: unknown[]): Promise<ActionResult> {
  return run(async () => {
    if (!Array.isArray(rows) || rows.length === 0) throw new ValidationError("File CSV kosong");
    if (rows.length > 2000) throw new ValidationError("Maksimal 2000 tamu per impor");

    const parsed = rows.map((r, i) => {
      try {
        return parseGuestInput(r);
      } catch (err) {
        if (err instanceof ValidationError) {
          throw new ValidationError(`Baris ${i + 2}: ${err.message}`);
        }
        throw err;
      }
    });

    const store = getStore();
    const existing = await store.listGuests();
    const byName = new Map(existing.map((g) => [g.nama.toLowerCase(), g]));
    const taken = new Set(existing.map((g) => g.token));

    const toInsert = [];
    const seen = new Set<string>();
    let updated = 0;
    let skipped = 0;
    for (const g of parsed) {
      const key = g.nama.toLowerCase();
      if (seen.has(key)) {
        skipped++; // nama dobel di file yang sama
        continue;
      }
      seen.add(key);
      const match = byName.get(key);
      if (match) {
        await store.updateGuest(match.id, g);
        updated++;
      } else {
        toInsert.push({ ...g, token: newToken(taken) });
      }
    }
    await store.insertGuests(toInsert);
    updateTag(TAGS.guests);
    return `${toInsert.length} tamu baru, ${updated} diperbarui${
      skipped ? `, ${skipped} nama dobel dilewati` : ""
    }`;
  });
}

/* ---------- Konten ---------- */

export async function saveContent(input: unknown): Promise<ActionResult> {
  return run(async () => {
    await getStore().saveContent(parseContent(input));
    updateTag(TAGS.content);
    return "Konten disimpan dan undangan diperbarui";
  });
}
