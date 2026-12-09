import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { io } from "next/cache";
import { cookies } from "next/headers";

const COOKIE = "admin_session";
const MAX_AGE_SECONDS = 60 * 60 * 12; // 12 jam

function secret(): string {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) {
    throw new Error("SESSION_SECRET belum diisi (minimal 32 karakter) di .env.local");
  }
  return s;
}

function sign(value: string): string {
  return createHmac("sha256", secret()).update(value).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

export function isAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD && (process.env.SESSION_SECRET?.length ?? 0) >= 32);
}

/** Bandingkan kata sandi tanpa membocorkan panjang/isi lewat waktu eksekusi */
export function checkPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  return safeEqual(sign(`pw:${input}`), sign(`pw:${expected}`));
}

export async function createSession() {
  const exp = Date.now() + MAX_AGE_SECONDS * 1000;
  (await cookies()).set(COOKIE, `${exp}.${sign(`admin.${exp}`)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function hasValidSession(): Promise<boolean> {
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value || !isAdminConfigured()) return false;
  const [exp, sig] = value.split(".");
  await io(); // waktu sekarang harus dibaca saat request, bukan saat prerender
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, sign(`admin.${exp}`));
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}
