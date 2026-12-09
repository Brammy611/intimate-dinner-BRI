import type { Metadata } from "next";
import Link from "next/link";
import { getStore } from "@/lib/db";
import { logout } from "../actions";
import { AdminNav } from "./AdminNav";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Admin Undangan" },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const local = getStore().kind === "local";

  return (
    <div className="min-h-svh bg-slate-50 text-slate-800">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <Link href="/admin" className="font-extrabold text-bri-blue">
            Admin Undangan
          </Link>
          <AdminNav />
          <div className="ml-auto flex items-center gap-3 text-sm">
            <a href="/" target="_blank" className="text-slate-600 hover:text-bri-blue">
              Lihat undangan ↗
            </a>
            <form action={logout}>
              <button className="rounded-lg px-3 py-1.5 text-slate-600 hover:bg-slate-100">Keluar</button>
            </form>
          </div>
        </div>
      </header>

      {local && (
        <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-sm text-amber-800">
          Mode lokal: Supabase belum dikonfigurasi, data disimpan di <code>.data/store.json</code>.
          Isi <code>SUPABASE_URL</code> dan <code>SUPABASE_SERVICE_ROLE_KEY</code> di <code>.env.local</code>.
        </div>
      )}

      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}
