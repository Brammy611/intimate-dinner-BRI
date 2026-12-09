import "server-only";
import { redirect } from "next/navigation";
import { hasValidSession } from "./session";

/**
 * Wajib dipanggil di setiap halaman & server action admin.
 * Server action bisa dipanggil langsung lewat POST, jadi jangan hanya
 * mengandalkan pengecekan di halaman.
 */
export async function requireAdmin() {
  if (!(await hasValidSession())) {
    redirect("/admin/login");
  }
}
