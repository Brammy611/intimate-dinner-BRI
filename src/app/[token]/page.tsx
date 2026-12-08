import { Invitation } from "@/components/Invitation";
import { guests } from "@/content";

/** Link tamu alternatif: /<token>. Semua token tamu di-prerender saat build. */
export function generateStaticParams() {
  return guests.map((g) => ({ token: g.token }));
}

export default function GuestPage({ params }: PageProps<"/[token]">) {
  const token = params.then((p) => p.token);
  return <Invitation token={token} />;
}
