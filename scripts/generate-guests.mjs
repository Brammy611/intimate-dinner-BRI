#!/usr/bin/env node
/**
 * Buat src/content/guests.json dari CSV daftar tamu, lalu cetak link per tamu.
 *
 *   node scripts/generate-guests.mjs tamu.csv https://undangan.example.com
 *
 * Kolom CSV (baris pertama header): nama,jabatan,instansi,no_hp
 * Token yang sudah ada (cocok berdasarkan nama) dipertahankan agar link lama tetap valid.
 */
import { randomInt } from "node:crypto";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const [csvPath, baseUrl = "http://localhost:3000"] = process.argv.slice(2);
if (!csvPath) {
  console.error("Pemakaian: node scripts/generate-guests.mjs <file.csv> [base-url]");
  process.exit(1);
}

const OUT = resolve(import.meta.dirname, "../src/content/guests.json");
// Tanpa karakter mirip (0/O, 1/l/I) agar mudah dibaca
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === "," || c === ";") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += c;
  }
  if (field || row.length) rows.push([...row, field]);
  return rows.filter((r) => r.some((v) => v.trim()));
}

const existing = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : [];
const tokenByName = new Map(existing.map((g) => [g.nama.trim().toLowerCase(), g.token]));
const used = new Set(existing.map((g) => g.token));

function newToken() {
  let t;
  do {
    t = Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
  } while (used.has(t));
  used.add(t);
  return t;
}

const [header, ...rows] = parseCsv(readFileSync(csvPath, "utf8").replace(/^﻿/, ""));
const cols = header.map((h) => h.trim().toLowerCase());
const col = (r, name) => (cols.includes(name) ? (r[cols.indexOf(name)] ?? "").trim() : "");

const guests = rows
  .map((r) => {
    const nama = col(r, "nama");
    if (!nama) return null;
    const g = {
      token: tokenByName.get(nama.toLowerCase()) ?? newToken(),
      nama,
    };
    for (const key of ["jabatan", "instansi", "no_hp"]) {
      const v = col(r, key);
      if (v) g[key] = v;
    }
    return g;
  })
  .filter(Boolean);

writeFileSync(OUT, JSON.stringify(guests, null, 2) + "\n");
console.log(`✓ ${guests.length} tamu ditulis ke src/content/guests.json\n`);
for (const g of guests) {
  console.log(`${g.nama}\t${baseUrl.replace(/\/$/, "")}/?to=${g.token}`);
}
