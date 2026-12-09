import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { seedGuests, type EventContent, type Guest } from "@/content";
import type { Store } from "./types";

/**
 * Penyimpanan file lokal untuk development tanpa Supabase.
 * Data disimpan di .data/store.json (di-.gitignore). Tidak untuk produksi.
 */
type LocalData = { content: EventContent | null; guests: Guest[] };

const FILE = join(process.cwd(), ".data", "store.json");

async function load(): Promise<LocalData> {
  try {
    return JSON.parse(await readFile(FILE, "utf8")) as LocalData;
  } catch {
    const now = new Date().toISOString();
    return {
      content: null,
      guests: seedGuests.map((g) => ({ ...g, id: randomUUID(), dibuka_pada: null, created_at: now })),
    };
  }
}

async function save(data: LocalData) {
  await mkdir(join(process.cwd(), ".data"), { recursive: true });
  await writeFile(FILE, JSON.stringify(data, null, 2));
}

export function createLocalStore(): Store {
  return {
    kind: "local",

    async getContent() {
      return (await load()).content;
    },

    async saveContent(content) {
      const data = await load();
      await save({ ...data, content });
    },

    async listGuests() {
      return (await load()).guests;
    },

    async getGuestByToken(token) {
      return (await load()).guests.find((g) => g.token === token) ?? null;
    },

    async insertGuests(rows) {
      const data = await load();
      const now = new Date().toISOString();
      data.guests.push(
        ...rows.map((r) => ({ ...r, id: randomUUID(), dibuka_pada: null, created_at: now })),
      );
      await save(data);
    },

    async updateGuest(id, patch) {
      const data = await load();
      data.guests = data.guests.map((g) => (g.id === id ? { ...g, ...patch } : g));
      await save(data);
    },

    async deleteGuests(ids) {
      const data = await load();
      const set = new Set(ids);
      data.guests = data.guests.filter((g) => !set.has(g.id));
      await save(data);
    },

    async markOpened(token) {
      const data = await load();
      const g = data.guests.find((x) => x.token === token);
      if (g && !g.dibuka_pada) {
        g.dibuka_pada = new Date().toISOString();
        await save(data);
      }
    },
  };
}
