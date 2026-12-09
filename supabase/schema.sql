-- Skema database undangan digital.
-- Jalankan sekali di Supabase: Dashboard → SQL Editor → paste → Run.

create extension if not exists pgcrypto;

-- Daftar tamu: satu baris per tamu, token unik untuk link undangan
create table if not exists public.guests (
  id          uuid primary key default gen_random_uuid(),
  token       text not null unique check (token ~ '^[A-Za-z0-9]{6,12}$'),
  nama        text not null check (char_length(nama) between 1 and 120),
  jabatan     text check (char_length(jabatan) <= 160),
  instansi    text check (char_length(instansi) <= 160),
  no_hp       text check (char_length(no_hp) <= 20),
  dibuka_pada timestamptz,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists guests_nama_idx on public.guests (lower(nama));

-- Konten undangan (teks, rundown, alamat, dll.) disimpan sebagai satu dokumen JSON
create table if not exists public.event_content (
  id         smallint primary key default 1 check (id = 1),
  data       jsonb not null,
  updated_at timestamptz not null default now()
);

-- updated_at otomatis
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists guests_updated_at on public.guests;
create trigger guests_updated_at before update on public.guests
  for each row execute function public.set_updated_at();

drop trigger if exists event_content_updated_at on public.event_content;
create trigger event_content_updated_at before update on public.event_content
  for each row execute function public.set_updated_at();

-- Keamanan: RLS aktif TANPA policy publik.
-- Hanya server Next.js (service role key) yang bisa membaca/menulis,
-- jadi daftar tamu tidak bisa diambil dari browser dengan anon key.
alter table public.guests enable row level security;
alter table public.event_content enable row level security;
