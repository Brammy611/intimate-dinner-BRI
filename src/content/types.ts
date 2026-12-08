export type Guest = {
  /** Token acak 6–8 karakter, unik per tamu */
  token: string;
  nama: string;
  jabatan?: string;
  instansi?: string;
  no_hp?: string;
};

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
};
