import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Masuk Admin" };

export default function LoginPage() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-slate-50 px-6">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <h1 className="text-2xl font-extrabold text-bri-blue">Admin Undangan</h1>
        <p className="mt-1 text-sm text-slate-500">Masukkan kata sandi untuk mengelola tamu dan konten.</p>
        <LoginForm />
      </div>
    </main>
  );
}
