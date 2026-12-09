import type { Toast } from "./useActionToast";

export function ToastView({ toast }: { toast: Toast }) {
  if (!toast) return null;
  return (
    <div
      role={toast.kind === "error" ? "alert" : "status"}
      className={`fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-xl px-4 py-3 text-sm font-semibold shadow-lg ${
        toast.kind === "error" ? "bg-red-600 text-white" : "bg-slate-900 text-white"
      }`}
    >
      {toast.text}
    </div>
  );
}
