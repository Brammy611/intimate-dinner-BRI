export type Guest = {
  id: string;
  /** Token acak, unik per tamu (dipakai di link ?to=) */
  token: string;
  nama: string;
  jabatan: string | null;
  instansi: string | null;
  no_hp: string | null;
  /** Waktu link pertama kali dibuka (ISO) */
  dibuka_pada: string | null;
  created_at: string;
};

/** Data yang bisa diisi admin untuk satu tamu */
export type GuestInput = {
  nama: string;
  jabatan: string | null;
  instansi: string | null;
  no_hp: string | null;
};

/** Data tamu yang aman ditampilkan di halaman undangan publik */
export type PublicGuest = Pick<Guest, "nama" | "jabatan" | "instansi">;

export type RundownItem = {
  /** Mis. "18.00-18.30" atau "20.55" */
  waktu: string;
  agenda: string;
};

export type EventContent = {
  meta: {
    title: string;
    description: string;
  };
  opening: {
    titleTop: string;
    titleMain: string[];
    subtitle: string;
    label: string;
  };
  hero: {
    greeting: string;
    fallbackName: string;
    /** Bagian sambutan sebelum nama acara */
    intro: string;
    eventName: string;
    /** Bagian sambutan setelah nama acara */
    closing: string;
  };
  event: {
    title: string;
    /** ISO 8601 dengan zona waktu WIB, dipakai untuk countdown */
    startsAt: string;
    dateLabel: string;
    timeLabel: string;
    address: string;
  };
  dressCode: {
    title: string;
    style: string;
    countdownTitle: string;
    countdownDoneLabel: string;
  };
  rundown: {
    title: string;
    items: RundownItem[];
  };
  performance: {
    title: string;
    name: string;
    role: string;
  };
  maps: {
    title: string;
    address: string;
    /** Kata kunci / koordinat untuk Google Maps */
    query: string;
    buttonLabel: string;
  };
  closing: {
    message: string;
  };
  share: {
    /** Template pesan WhatsApp. Placeholder: {nama} {jabatan} {instansi} {link} */
    waTemplate: string;
  };
};
