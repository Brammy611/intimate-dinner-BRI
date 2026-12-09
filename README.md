# Undangan Digital — Intimate Dinner Merchant Lucky Ride

Undangan digital mobile-first (Next.js 16 + TypeScript + Tailwind v4) sesuai `docs/PRD.md`
dan desain di `references/`.

## Menjalankan

```bash
npm install
npm run dev
```

- Sapaan umum: http://localhost:3000
- Tamu (token): http://localhost:3000/?to=k7Qm2X atau http://localhost:3000/k7Qm2X

## Section (urutan)

| # | Section | Komponen |
| --- | --- | --- |
| 1 | Opening | `src/components/sections/Opening.tsx` |
| 2 | Hero (nama tamu) | `src/components/sections/Hero.tsx` |
| 3 | Waktu & Tempat | `src/components/sections/EventInfo.tsx` |
| 4 | Dress Code + Countdown | `src/components/sections/DressCode.tsx` |
| 5 | Rundown | `src/components/sections/Rundown.tsx` |
| 6 | Special Performance | `src/components/sections/Performance.tsx` |
| 7 | Maps | `src/components/sections/Maps.tsx` |
| 8 | Penutup | `src/components/sections/Closing.tsx` |

Kotak dekoratif di sudut ada di `src/components/Section.tsx`; animasi masuk di `Reveal.tsx`.

## Admin & database (Supabase)

Halaman **/admin** (login kata sandi) untuk:

- **Daftar Tamu** — tambah/edit/hapus, impor CSV (`nama,jabatan,instansi,no_hp`), ekspor CSV + link,
  salin link, salin pesan / buka WhatsApp, status "sudah dibuka", buat ulang link.
- **Konten & Rundown** — semua teks undangan, tanggal countdown (WIB), rundown (tambah/hapus/urutkan),
  alamat & pencarian Google Maps, template pesan WhatsApp.

Perubahan langsung tampil di undangan setelah disimpan (cache diperbarui via `updateTag`).

### Setup Supabase

1. Buat project di https://supabase.com.
2. SQL Editor → jalankan isi `supabase/schema.sql`.
3. Salin `.env.example` ke `.env.local`, isi `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`
   (Project Settings → API), `ADMIN_PASSWORD`, dan `SESSION_SECRET`.
4. Isi data awal (konten bawaan + contoh tamu):
   ```bash
   node --env-file=.env.local scripts/seed-supabase.mjs
   ```
5. `npm run dev` → buka http://localhost:3000/admin.

Keamanan: tabel memakai RLS tanpa policy publik, dan hanya server (service role key) yang
mengakses database. Daftar tamu tidak bisa dibaca dari browser. Setiap server action admin
memeriksa sesi login sendiri.

Tanpa env Supabase, aplikasi berjalan di **mode lokal** (data di `.data/store.json`),
cocok untuk development saja.

### Struktur data

- `src/content/default-content.json` — konten bawaan (seed & cadangan jika DB kosong).
- `src/content/seed-guests.json` — contoh tamu untuk seed.
- `src/lib/db/` — penyimpanan Supabase / lokal; `src/lib/data.ts` — pembacaan ter-cache untuk halaman publik.
- `src/app/admin/` — halaman & server action admin.

## Asset & referensi

| Folder | Isi |
| --- | --- |
| `src/assets/` | Gambar & SVG yang dipakai komponen (di-import, otomatis dioptimasi) |
| `public/` | File statis yang diakses via URL (`/images/...`, `/audio/...`) |
| `references/` | Mockup desain — tidak ikut di-deploy |
| `docs/` | PRD |

## Deploy

Isi semua variabel di `.env.example` pada hosting (mis. Vercel → Settings → Environment Variables).
`NEXT_PUBLIC_SITE_URL` dipakai untuk link tamu & gambar pratinjau WhatsApp. Halaman sudah `noindex`.
