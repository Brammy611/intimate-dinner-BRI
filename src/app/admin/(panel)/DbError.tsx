/**
 * Ditampilkan di halaman admin (setelah login) jika database tidak bisa diakses,
 * agar penyebabnya terlihat tanpa harus membuka log server.
 */
export function DbError({ error }: { error: unknown }) {
  const message = error instanceof Error ? error.message : String(error);
  return (
    <div role="alert" className="admin-card space-y-3 p-6">
      <h1 className="text-lg font-bold text-red-700">Database tidak bisa diakses</h1>
      <p className="rounded-lg bg-red-50 p-3 font-mono text-sm text-red-800">{message}</p>
      <ul className="list-disc space-y-1 pl-5 text-sm text-slate-600">
        <li>
          <code>SUPABASE_URL</code> harus berupa URL project saja, mis.{" "}
          <code>https://abcdefgh.supabase.co</code>.
        </li>
        <li>
          <code>SUPABASE_SERVICE_ROLE_KEY</code> harus secret / service_role key (bukan anon /
          publishable).
        </li>
        <li>
          Tabel belum ada? Jalankan <code>supabase/schema.sql</code> di Supabase SQL Editor.
        </li>
        <li>Setelah mengubah environment variable di Vercel, lakukan Redeploy.</li>
      </ul>
    </div>
  );
}
