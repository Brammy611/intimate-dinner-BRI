import { defaultContent, type EventContent, type GuestInput } from "@/content";

export class ValidationError extends Error {}

function optionalText(value: unknown, max: number, label: string): string | null {
  if (value === undefined || value === null) return null;
  if (typeof value !== "string") throw new ValidationError(`${label} tidak valid`);
  const v = value.trim().replace(/\s+/g, " ");
  if (v.length > max) throw new ValidationError(`${label} maksimal ${max} karakter`);
  return v || null;
}

/** Simpan nomor HP dalam format 62xxxxxxxx agar langsung bisa dipakai wa.me */
export function normalizePhone(value: unknown): string | null {
  const raw = optionalText(value, 30, "No. HP");
  if (!raw) return null;
  let digits = raw.replace(/[^\d]/g, "");
  if (digits.startsWith("0")) digits = "62" + digits.slice(1);
  else if (digits.startsWith("8")) digits = "62" + digits;
  if (digits.length < 9 || digits.length > 15) throw new ValidationError("No. HP tidak valid");
  return digits;
}

export function parseGuestInput(value: unknown): GuestInput {
  if (typeof value !== "object" || value === null) throw new ValidationError("Data tamu tidak valid");
  const v = value as Record<string, unknown>;
  const nama = optionalText(v.nama, 120, "Nama");
  if (!nama) throw new ValidationError("Nama wajib diisi");
  return {
    nama,
    jabatan: optionalText(v.jabatan, 160, "Jabatan"),
    instansi: optionalText(v.instansi, 160, "Instansi"),
    no_hp: normalizePhone(v.no_hp),
  };
}

const MAX_TEXT = 4000;
const MAX_ITEMS = 50;

/**
 * Validasi konten mengikuti bentuk `defaultContent`:
 * setiap key wajib ada dengan tipe yang sama; key asing dibuang.
 */
function conform(shape: unknown, input: unknown, path: string): unknown {
  if (typeof shape === "string") {
    if (typeof input !== "string") throw new ValidationError(`${path} harus berupa teks`);
    const v = input.trim();
    if (v.length > MAX_TEXT) throw new ValidationError(`${path} terlalu panjang`);
    return v;
  }
  if (Array.isArray(shape)) {
    if (!Array.isArray(input)) throw new ValidationError(`${path} harus berupa daftar`);
    if (input.length > MAX_ITEMS) throw new ValidationError(`${path} maksimal ${MAX_ITEMS} item`);
    return input.map((item, i) => conform(shape[0], item, `${path}[${i + 1}]`));
  }
  if (typeof shape === "object" && shape !== null) {
    if (typeof input !== "object" || input === null || Array.isArray(input)) {
      throw new ValidationError(`${path} tidak valid`);
    }
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(shape)) {
      out[key] = conform(
        (shape as Record<string, unknown>)[key],
        (input as Record<string, unknown>)[key],
        path ? `${path}.${key}` : key,
      );
    }
    return out;
  }
  throw new ValidationError(`${path} tidak dikenali`);
}

export function parseContent(input: unknown): EventContent {
  const content = conform(defaultContent, input, "") as EventContent;
  if (Number.isNaN(Date.parse(content.event.startsAt))) {
    throw new ValidationError("Tanggal & jam acara tidak valid");
  }
  if (content.rundown.items.some((it) => !it.waktu || !it.agenda)) {
    throw new ValidationError("Setiap rundown wajib punya waktu dan agenda");
  }
  if (content.opening.titleMain.length === 0) {
    throw new ValidationError("Judul utama Opening wajib diisi");
  }
  return content;
}

/**
 * Lengkapi konten dari database dengan konten bawaan
 * (mis. setelah ada field baru ditambahkan di kode).
 */
export function withDefaults(stored: unknown): EventContent {
  function merge(shape: unknown, value: unknown): unknown {
    if (typeof shape === "string") return typeof value === "string" ? value : shape;
    if (Array.isArray(shape)) {
      return Array.isArray(value) ? value.map((v) => merge(shape[0], v)) : shape;
    }
    if (typeof shape === "object" && shape !== null) {
      const src = typeof value === "object" && value !== null ? (value as Record<string, unknown>) : {};
      return Object.fromEntries(
        Object.entries(shape).map(([k, s]) => [k, merge(s, src[k])]),
      );
    }
    return value;
  }
  return merge(defaultContent, stored) as EventContent;
}
