import "server-only";
import type { Store } from "./types";
import { createLocalStore } from "./local-store";
import { createSupabaseStore } from "./supabase-store";

let store: Store | undefined;

/**
 * supabase-js butuh URL project saja (https://xxx.supabase.co).
 * Jika yang di-paste URL REST (…/rest/v1/), buang path-nya.
 */
function supabaseOrigin(url: string): string {
  try {
    return new URL(url).origin;
  } catch {
    throw new Error("SUPABASE_URL tidak valid. Contoh: https://abcdefgh.supabase.co");
  }
}

/** Supabase jika SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY diisi, selain itu file lokal */
export function getStore(): Store {
  if (!store) {
    const url = process.env.SUPABASE_URL?.trim();
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
    store = url && key ? createSupabaseStore(supabaseOrigin(url), key) : createLocalStore();
  }
  return store;
}

export type { NewGuest, Store } from "./types";
