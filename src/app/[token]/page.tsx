import { Invitation } from "@/components/Invitation";
import { listGuestTokens } from "@/lib/data";

/**
 * Link tamu alternatif: /<token>.
 * Token yang ada saat build di-prerender; tamu yang ditambah setelahnya tetap
 * bisa dibuka (nama dimuat saat request). Cache Components mewajibkan minimal 1 param.
 */
export async function generateStaticParams() {
  const tokens = await listGuestTokens();
  return tokens.length > 0 ? tokens.map((token) => ({ token })) : [{ token: "__preview__" }];
}

export default function GuestPage({ params }: PageProps<"/[token]">) {
  const token = params.then((p) => p.token);
  return <Invitation token={token} />;
}
