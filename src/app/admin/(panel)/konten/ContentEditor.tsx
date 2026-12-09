"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import type { EventContent, RundownItem } from "@/content";
import { saveContent } from "../../actions";
import { ToastView } from "../ToastView";
import { useActionToast } from "../useActionToast";

type SectionKey = Exclude<keyof EventContent, "rundown">;

type Field = {
  key: string;
  label: string;
  type?: "text" | "textarea" | "lines" | "datetime";
  hint?: string;
};

/** Field per section; urutannya mengikuti urutan section di undangan */
const SECTIONS: { key: SectionKey; title: string; fields: Field[] }[] = [
  {
    key: "opening",
    title: "1. Opening",
    fields: [
      { key: "titleTop", label: "Judul atas" },
      { key: "titleMain", label: "Judul utama", type: "lines", hint: "Satu baris per baris judul" },
      { key: "subtitle", label: "Subjudul" },
      { key: "label", label: "Label besar" },
    ],
  },
  {
    key: "hero",
    title: "2. Hero (sambutan)",
    fields: [
      { key: "greeting", label: "Sapaan" },
      { key: "fallbackName", label: "Nama jika token tidak dikenal" },
      { key: "intro", label: "Paragraf pembuka", type: "textarea" },
      { key: "eventName", label: "Nama acara (tebal)", type: "textarea" },
      { key: "closing", label: "Paragraf penutup", type: "textarea" },
    ],
  },
  {
    key: "event",
    title: "3. Waktu & Tempat",
    fields: [
      { key: "title", label: "Judul section" },
      { key: "startsAt", label: "Mulai acara (WIB) — dipakai countdown", type: "datetime" },
      { key: "dateLabel", label: "Teks tanggal" },
      { key: "timeLabel", label: "Teks jam" },
      { key: "address", label: "Alamat", type: "textarea" },
    ],
  },
  {
    key: "dressCode",
    title: "4. Dress Code & Countdown",
    fields: [
      { key: "title", label: "Judul" },
      { key: "style", label: "Dress code" },
      { key: "countdownTitle", label: "Judul countdown" },
      { key: "countdownDoneLabel", label: "Teks setelah acara dimulai" },
    ],
  },
  {
    key: "performance",
    title: "6. Special Performance",
    fields: [
      { key: "title", label: "Judul" },
      { key: "name", label: "Nama pengisi acara" },
      { key: "role", label: "Peran" },
    ],
  },
  {
    key: "maps",
    title: "7. Maps",
    fields: [
      { key: "title", label: "Judul" },
      { key: "address", label: "Alamat", type: "textarea" },
      { key: "query", label: "Pencarian Google Maps", hint: "Nama tempat + alamat, atau koordinat “-6.99,110.42”" },
      { key: "buttonLabel", label: "Teks tombol" },
    ],
  },
  {
    key: "closing",
    title: "8. Penutup",
    fields: [{ key: "message", label: "Ucapan penutup", type: "textarea" }],
  },
  {
    key: "meta",
    title: "Pratinjau link (WhatsApp / Google)",
    fields: [
      { key: "title", label: "Judul halaman" },
      { key: "description", label: "Deskripsi", type: "textarea" },
    ],
  },
  {
    key: "share",
    title: "Pesan WhatsApp",
    fields: [
      {
        key: "waTemplate",
        label: "Template pesan",
        type: "textarea",
        hint: "Placeholder: {nama} {jabatan} {instansi} {link}",
      },
    ],
  },
];

/** ISO (+07:00) → nilai input datetime-local dalam WIB */
function isoToWib(iso: string): string {
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return "";
  return new Date(t + 7 * 3600_000).toISOString().slice(0, 16);
}

function wibToIso(local: string): string {
  return local ? `${local}:00+07:00` : "";
}

function Card({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <section className="admin-card p-5">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="font-bold text-slate-900">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function ContentEditor({ initial }: { initial: EventContent }) {
  const [content, setContent] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const { toast, run, pending } = useActionToast();
  const dirty = JSON.stringify(content) !== JSON.stringify(saved);

  function setField(section: SectionKey, key: string, value: unknown) {
    setContent((c) => ({ ...c, [section]: { ...c[section], [key]: value } }));
  }

  function setRundown(items: RundownItem[]) {
    setContent((c) => ({ ...c, rundown: { ...c.rundown, items } }));
  }

  function moveItem(i: number, dir: -1 | 1) {
    const items = [...content.rundown.items];
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    [items[i], items[j]] = [items[j], items[i]];
    setRundown(items);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const snapshot = content;
    run(() => saveContent(snapshot), () => setSaved(snapshot));
  }

  function renderField(section: SectionKey, f: Field) {
    const raw = (content[section] as Record<string, unknown>)[f.key];
    const id = `${section}-${f.key}`;
    let input: ReactNode;
    if (f.type === "lines") {
      input = (
        <textarea
          id={id}
          rows={3}
          className="admin-input"
          value={(raw as string[]).join("\n")}
          onChange={(e) => setField(section, f.key, e.target.value.split("\n"))}
          onBlur={(e) =>
            setField(
              section,
              f.key,
              e.target.value.split("\n").map((l) => l.trim()).filter(Boolean),
            )
          }
        />
      );
    } else if (f.type === "datetime") {
      input = (
        <input
          id={id}
          type="datetime-local"
          required
          className="admin-input"
          value={isoToWib(raw as string)}
          onChange={(e) => setField(section, f.key, wibToIso(e.target.value))}
        />
      );
    } else if (f.type === "textarea") {
      input = (
        <textarea
          id={id}
          rows={f.key === "waTemplate" ? 8 : 3}
          className="admin-input"
          value={raw as string}
          onChange={(e) => setField(section, f.key, e.target.value)}
        />
      );
    } else {
      input = (
        <input
          id={id}
          className="admin-input"
          value={raw as string}
          onChange={(e) => setField(section, f.key, e.target.value)}
        />
      );
    }
    return (
      <div key={f.key} className={f.type === "textarea" || f.type === "lines" ? "sm:col-span-2" : ""}>
        <label htmlFor={id} className="mb-1 block text-sm font-semibold text-slate-700">
          {f.label}
        </label>
        {input}
        {f.hint && <p className="mt-1 text-xs text-slate-500">{f.hint}</p>}
      </div>
    );
  }

  const sectionCard = (s: (typeof SECTIONS)[number]) => (
    <Card key={s.key} title={s.title}>
      <div className="grid gap-4 sm:grid-cols-2">{s.fields.map((f) => renderField(s.key, f))}</div>
    </Card>
  );

  // Rundown ditaruh setelah section 4 agar urutannya sama dengan undangan
  const before = SECTIONS.filter((s) => ["opening", "hero", "event", "dressCode"].includes(s.key));
  const after = SECTIONS.filter((s) => !before.includes(s));

  return (
    <form onSubmit={onSubmit} className="space-y-6 pb-24">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Konten & Rundown</h1>
        <p className="mt-1 text-sm text-slate-500">
          Perubahan langsung tampil di undangan setelah disimpan.
        </p>
      </div>

      {before.map(sectionCard)}

      <Card
        title="5. Rundown"
        action={
          <button
            type="button"
            className="admin-btn"
            onClick={() => setRundown([...content.rundown.items, { waktu: "", agenda: "" }])}
          >
            + Tambah agenda
          </button>
        }
      >
        <div className="mb-4 max-w-sm">
          <label htmlFor="rundown-title" className="mb-1 block text-sm font-semibold text-slate-700">
            Judul section
          </label>
          <input
            id="rundown-title"
            className="admin-input"
            value={content.rundown.title}
            onChange={(e) => setContent((c) => ({ ...c, rundown: { ...c.rundown, title: e.target.value } }))}
          />
        </div>
        <ol className="space-y-2">
          {content.rundown.items.map((item, i) => (
            <li key={i} className="flex flex-wrap items-center gap-2 rounded-xl bg-slate-50 p-2 sm:flex-nowrap">
              <span className="w-6 text-center text-xs font-bold text-slate-400">{i + 1}</span>
              <input
                aria-label={`Waktu agenda ${i + 1}`}
                className="admin-input sm:!w-40"
                placeholder="18.00-18.30"
                required
                value={item.waktu}
                onChange={(e) =>
                  setRundown(content.rundown.items.map((it, j) => (j === i ? { ...it, waktu: e.target.value } : it)))
                }
              />
              <input
                aria-label={`Nama agenda ${i + 1}`}
                className="admin-input min-w-0 flex-1"
                placeholder="Nama agenda"
                required
                value={item.agenda}
                onChange={(e) =>
                  setRundown(content.rundown.items.map((it, j) => (j === i ? { ...it, agenda: e.target.value } : it)))
                }
              />
              <div className="flex gap-1">
                <button type="button" className="admin-btn !px-2.5" aria-label="Naikkan" disabled={i === 0} onClick={() => moveItem(i, -1)}>
                  ↑
                </button>
                <button
                  type="button"
                  className="admin-btn !px-2.5"
                  aria-label="Turunkan"
                  disabled={i === content.rundown.items.length - 1}
                  onClick={() => moveItem(i, 1)}
                >
                  ↓
                </button>
                <button
                  type="button"
                  className="admin-btn !px-2.5 !text-red-600"
                  aria-label="Hapus agenda"
                  onClick={() => setRundown(content.rundown.items.filter((_, j) => j !== i))}
                >
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ol>
      </Card>

      {after.map(sectionCard)}

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-end gap-3 px-4 py-3">
          <span className="text-sm text-slate-500">{dirty ? "Ada perubahan belum disimpan" : "Semua tersimpan"}</span>
          <button type="button" className="admin-btn" disabled={!dirty || pending} onClick={() => setContent(saved)}>
            Batalkan
          </button>
          <button type="submit" className="admin-btn-primary" disabled={!dirty || pending}>
            {pending ? "Menyimpan…" : "Simpan perubahan"}
          </button>
        </div>
      </div>

      <ToastView toast={toast} />
    </form>
  );
}
