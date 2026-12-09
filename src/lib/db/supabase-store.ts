import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Guest } from "@/content";
import type { NewGuest, Store } from "./types";

const GUEST_COLUMNS = "id, token, nama, jabatan, instansi, no_hp, dibuka_pada, created_at";

function fail(action: string, error: { message: string } | null): never {
  throw new Error(`Supabase gagal ${action}: ${error?.message ?? "unknown error"}`);
}

export function createSupabaseStore(url: string, serviceRoleKey: string): Store {
  const db: SupabaseClient = createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  return {
    kind: "supabase",

    async getContent() {
      const { data, error } = await db.from("event_content").select("data").eq("id", 1).maybeSingle();
      if (error) fail("membaca konten", error);
      return data?.data ?? null;
    },

    async saveContent(content) {
      const { error } = await db.from("event_content").upsert({ id: 1, data: content });
      if (error) fail("menyimpan konten", error);
    },

    async listGuests() {
      const { data, error } = await db
        .from("guests")
        .select(GUEST_COLUMNS)
        .order("created_at", { ascending: true })
        .limit(5000);
      if (error) fail("membaca daftar tamu", error);
      return (data ?? []) as Guest[];
    },

    async getGuestByToken(token) {
      const { data, error } = await db
        .from("guests")
        .select(GUEST_COLUMNS)
        .eq("token", token)
        .maybeSingle();
      if (error) fail("membaca tamu", error);
      return (data as Guest | null) ?? null;
    },

    async insertGuests(rows: NewGuest[]) {
      if (rows.length === 0) return;
      const { error } = await db.from("guests").insert(rows);
      if (error) fail("menambah tamu", error);
    },

    async updateGuest(id, patch) {
      const { error } = await db.from("guests").update(patch).eq("id", id);
      if (error) fail("mengubah tamu", error);
    },

    async deleteGuests(ids) {
      if (ids.length === 0) return;
      const { error } = await db.from("guests").delete().in("id", ids);
      if (error) fail("menghapus tamu", error);
    },

    async markOpened(token) {
      const { error } = await db
        .from("guests")
        .update({ dibuka_pada: new Date().toISOString() })
        .eq("token", token)
        .is("dibuka_pada", null);
      if (error) fail("mencatat link dibuka", error);
    },
  };
}
