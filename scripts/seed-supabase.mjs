#!/usr/bin/env node
/**
 * Isi Supabase dengan konten bawaan + contoh tamu (aman dijalankan berulang).
 * Jalankan setelah supabase/schema.sql dieksekusi:
 *
 *   node --env-file=.env.local scripts/seed-supabase.mjs
 *
 * Konten yang sudah ada TIDAK ditimpa kecuali memakai --force-content.
 */
import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY wajib diisi di .env.local");
  process.exit(1);
}

const forceContent = process.argv.includes("--force-content");
const read = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), "utf8"));
const content = read("../src/content/default-content.json");
const guests = read("../src/content/seed-guests.json");

// Terima juga URL yang di-paste dengan /rest/v1/ di belakangnya
const db = createClient(new URL(url.trim()).origin, key.trim(), { auth: { persistSession: false } });

const { data: existing, error: readErr } = await db.from("event_content").select("id").eq("id", 1).maybeSingle();
if (readErr) throw readErr;

if (!existing || forceContent) {
  const { error } = await db.from("event_content").upsert({ id: 1, data: content });
  if (error) throw error;
  console.log("✓ Konten undangan disimpan");
} else {
  console.log("• Konten sudah ada, dilewati (pakai --force-content untuk menimpa)");
}

const { error } = await db.from("guests").upsert(guests, { onConflict: "token", ignoreDuplicates: true });
if (error) throw error;
console.log(`✓ ${guests.length} contoh tamu dipastikan ada`);
