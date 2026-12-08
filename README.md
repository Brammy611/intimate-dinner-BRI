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

## Mengubah konten (tanpa menyentuh komponen)

- **Teks acara, rundown, alamat, countdown** → `src/content/event.json`
  (`event.startsAt` dipakai countdown, format ISO dengan `+07:00` = WIB).
- **Daftar tamu** → `src/content/guests.json` (`token`, `nama`, `jabatan?`, `instansi?`, `no_hp?`).
  Jabatan/instansi kosong otomatis disembunyikan; token tidak dikenal → "Bapak/Ibu Tamu Undangan".

### Membuat token & link dari CSV

```bash
node scripts/generate-guests.mjs tamu.csv https://domain-undangan.com
```

CSV berheader `nama,jabatan,instansi,no_hp`. Skrip menulis `guests.json` (token acak 6 karakter,
token lama dipertahankan berdasarkan nama) dan mencetak link per tamu.

## Asset & referensi

| Folder | Isi |
| --- | --- |
| `src/assets/` | Gambar & SVG yang dipakai komponen (di-import, otomatis dioptimasi) |
| `public/` | File statis yang diakses via URL (`/images/...`, `/audio/...`) |
| `references/` | Mockup desain — tidak ikut di-deploy |
| `docs/` | PRD |

## Deploy

Set env `NEXT_PUBLIC_SITE_URL=https://domain-undangan.com` agar gambar pratinjau (Open Graph)
benar saat link dibagikan di WhatsApp. Halaman sudah `noindex`.
