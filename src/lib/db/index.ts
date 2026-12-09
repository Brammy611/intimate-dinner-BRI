import "server-only";
import type { Store } from "./types";
import { createLocalStore } from "./local-store";
import { createSupabaseStore } from "./supabase-store";

let store: Store | undefined;

/** Supabase jika SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY diisi, selain itu file lokal */
export function getStore(): Store {
  if (!store) {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    store = url && key ? createSupabaseStore(url, key) : createLocalStore();
  }
  return store;
}

export type { NewGuest, Store } from "./types";
