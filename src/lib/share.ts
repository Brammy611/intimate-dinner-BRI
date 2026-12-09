import type { Guest } from "@/content";

export function guestLink(baseUrl: string, token: string): string {
  return `${baseUrl.replace(/\/$/, "")}/?to=${encodeURIComponent(token)}`;
}

/** Isi template WhatsApp. Placeholder: {nama} {jabatan} {instansi} {link} */
export function fillTemplate(template: string, guest: Guest, link: string): string {
  return template
    .replaceAll("{nama}", guest.nama)
    .replaceAll("{jabatan}", guest.jabatan ?? "")
    .replaceAll("{instansi}", guest.instansi ?? "")
    .replaceAll("{link}", link);
}

/** Link wa.me: dengan nomor membuka chat tamu, tanpa nomor memilih kontak */
export function whatsappUrl(phone: string | null, message: string): string {
  const text = encodeURIComponent(message);
  return phone ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`;
}
