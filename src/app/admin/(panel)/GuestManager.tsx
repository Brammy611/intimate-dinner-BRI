"use client";

import { useMemo, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import type { Guest, GuestInput } from "@/content";
import { csvToObjects, toCsv } from "@/lib/csv";
import { fillTemplate, guestLink, whatsappUrl } from "@/lib/share";
import { createGuest, deleteGuests, importGuests, regenerateToken, updateGuest } from "../actions";
import { ToastView } from "./ToastView";
import { useActionToast } from "./useActionToast";

type Props = {
  guests: Guest[];
  waTemplate: string;
  /** NEXT_PUBLIC_SITE_URL; jika kosong pakai origin browser */
  siteUrl: string;
};

const EMPTY: GuestInput = { nama: "", jabatan: "", instansi: "", no_hp: "" };

const noop = () => () => {};
function useBaseUrl(siteUrl: string) {
  const origin = useSyncExternalStore(
    noop,
    () => window.location.origin,
    () => "",
  );
  return siteUrl || origin;
}

function formatDate(iso: string | null) {
  if (!iso) return null;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(new Date(iso));
}

function download(filename: string, content: string) {
  const url = URL.createObjectURL(new Blob(["﻿" + content], { type: "text/csv;charset=utf-8" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: filename });
  a.click();
  URL.revokeObjectURL(url);
}

export function GuestManager({ guests, waTemplate, siteUrl }: Props) {
  const baseUrl = useBaseUrl(siteUrl);
  const { toast, notify, run, pending } = useActionToast();
  const [query, setQuery] = useState("");
  /** null = form tertutup, "new" = tambah, selain itu id tamu yang diedit */
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<GuestInput>(EMPTY);
  const fileRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return guests;
    return guests.filter((g) =>
      [g.nama, g.jabatan, g.instansi, g.no_hp, g.token].some((v) => v?.toLowerCase().includes(q)),
    );
  }, [guests, query]);

  const openedCount = guests.filter((g) => g.dibuka_pada).length;
  const editingGuest = editing && editing !== "new" ? guests.find((g) => g.id === editing) : undefined;

  function openForm(guest?: Guest) {
    setEditing(guest?.id ?? "new");
    setForm(
      guest
        ? { nama: guest.nama, jabatan: guest.jabatan ?? "", instansi: guest.instansi ?? "", no_hp: guest.no_hp ?? "" }
        : EMPTY,
    );
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const close = () => setEditing(null);
    if (editing === "new") run(() => createGuest(form), close);
    else if (editing) run(() => updateGuest(editing, form), close);
  }

  async function copy(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      notify({ kind: "ok", text: `${label} disalin` });
    } catch {
      notify({ kind: "error", text: "Browser menolak akses clipboard" });
    }
  }

  async function onImport(file: File) {
    const rows = csvToObjects(await file.text());
    if (fileRef.current) fileRef.current.value = "";
    if (rows.length === 0) {
      notify({ kind: "error", text: "CSV kosong atau tidak berheader" });
      return;
    }
    if (!("nama" in rows[0])) {
      notify({ kind: "error", text: "Kolom 'nama' tidak ditemukan di baris header CSV" });
      return;
    }
    run(() => importGuests(rows));
  }

  function onExport() {
    const csv = toCsv(
      ["nama", "jabatan", "instansi", "no_hp", "token", "link", "dibuka_pada"],
      guests.map((g) => [
        g.nama,
        g.jabatan,
        g.instansi,
        g.no_hp,
        g.token,
        guestLink(baseUrl, g.token),
        g.dibuka_pada,
      ]),
    );
    download("daftar-tamu.csv", csv);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Daftar Tamu</h1>
          <p className="mt-1 text-sm text-slate-500">
            {guests.length} tamu · {openedCount} sudah membuka undangan
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="admin-btn" onClick={() => fileRef.current?.click()} disabled={pending}>
            Impor CSV
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".csv,text/csv"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && onImport(e.target.files[0])}
          />
          <button className="admin-btn" onClick={onExport} disabled={guests.length === 0}>
            Ekspor CSV + link
          </button>
          <button className="admin-btn-primary" onClick={() => openForm()}>
            + Tambah tamu
          </button>
        </div>
      </div>

      <p className="text-xs text-slate-500">
        Format CSV: baris pertama header <code>nama,jabatan,instansi,no_hp</code>. Nama yang sudah ada
        akan diperbarui (link lama tetap berlaku), nama baru mendapat link baru.
      </p>

      {editing && (
        <form onSubmit={onSubmit} className="admin-card space-y-4 p-5">
          <h2 className="font-bold text-slate-900">
            {editing === "new" ? "Tambah tamu" : `Edit: ${editingGuest?.nama ?? ""}`}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {(
              [
                ["nama", "Nama *", "Fransisca Endah Kusumastuti"],
                ["jabatan", "Jabatan", "Retail Funding Transaction Head"],
                ["instansi", "Instansi", "PT. Bank Rakyat Indonesia, Tbk"],
                ["no_hp", "No. HP / WhatsApp", "0812xxxxxxx"],
              ] as const
            ).map(([key, label, placeholder]) => (
              <label key={key} className="block space-y-1">
                <span className="text-sm font-semibold text-slate-700">{label}</span>
                <input
                  className="admin-input"
                  value={form[key] ?? ""}
                  required={key === "nama"}
                  maxLength={key === "nama" ? 120 : 160}
                  inputMode={key === "no_hp" ? "tel" : undefined}
                  placeholder={placeholder}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                />
              </label>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="submit" className="admin-btn-primary" disabled={pending}>
              {pending ? "Menyimpan…" : "Simpan"}
            </button>
            <button type="button" className="admin-btn" onClick={() => setEditing(null)}>
              Batal
            </button>
            {editingGuest && (
              <button
                type="button"
                className="admin-btn ml-auto text-amber-700"
                disabled={pending}
                onClick={() => {
                  if (confirm(`Buat link baru untuk ${editingGuest.nama}? Link lama tidak akan berlaku lagi.`)) {
                    run(() => regenerateToken(editingGuest.id));
                  }
                }}
              >
                Buat ulang link
              </button>
            )}
          </div>
        </form>
      )}

      <div className="admin-card overflow-hidden">
        <div className="border-b border-slate-200 p-3">
          <input
            type="search"
            placeholder="Cari nama, jabatan, instansi, no. HP…"
            className="admin-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Tamu</th>
                <th className="px-4 py-3">No. HP</th>
                <th className="px-4 py-3">Link</th>
                <th className="px-4 py-3">Dibuka</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((g) => {
                const link = guestLink(baseUrl, g.token);
                const message = fillTemplate(waTemplate, g, link);
                return (
                  <tr key={g.id} className="align-top hover:bg-slate-50/60">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-900">{g.nama}</p>
                      {(g.jabatan || g.instansi) && (
                        <p className="text-xs text-slate-500">
                          {[g.jabatan, g.instansi].filter(Boolean).join(" · ")}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-slate-600">{g.no_hp ?? "—"}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">?to={g.token}</code>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {g.dibuka_pada ? (
                        <span className="text-emerald-700">✓ {formatDate(g.dibuka_pada)}</span>
                      ) : (
                        <span className="text-slate-400">Belum</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap justify-end gap-1.5">
                        <button className="admin-btn !px-2.5 !py-1" onClick={() => copy(link, "Link")}>
                          Salin link
                        </button>
                        <button className="admin-btn !px-2.5 !py-1" onClick={() => copy(message, "Pesan WhatsApp")}>
                          Salin pesan
                        </button>
                        <a
                          className="admin-btn !px-2.5 !py-1 !text-emerald-700"
                          href={whatsappUrl(g.no_hp, message)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          WhatsApp
                        </a>
                        <button className="admin-btn !px-2.5 !py-1" onClick={() => openForm(g)}>
                          Edit
                        </button>
                        <button
                          className="admin-btn !px-2.5 !py-1 !text-red-600"
                          disabled={pending}
                          onClick={() => {
                            if (confirm(`Hapus ${g.nama}? Link undangannya tidak akan berlaku lagi.`)) {
                              run(() => deleteGuests([g.id]));
                            }
                          }}
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-slate-500">
                    {guests.length === 0 ? "Belum ada tamu. Tambah manual atau impor CSV." : "Tidak ada yang cocok."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ToastView toast={toast} />
    </div>
  );
}
