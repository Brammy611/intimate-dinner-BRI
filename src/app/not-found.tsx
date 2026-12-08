import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="section-title">Halaman tidak ditemukan</h1>
      <Link href="/" className="gradient-border rounded-xl px-4 py-2 font-medium">
        Buka undangan
      </Link>
    </main>
  );
}
