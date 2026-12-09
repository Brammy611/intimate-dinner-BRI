"use client";

import { useCallback, useState, useTransition } from "react";
import type { ActionResult } from "../actions";

export type Toast = { kind: "ok" | "error"; text: string } | null;

/** Jalankan server action dan tampilkan hasilnya sebagai notifikasi singkat */
export function useActionToast() {
  const [toast, setToast] = useState<Toast>(null);
  const [pending, startTransition] = useTransition();

  const notify = useCallback((t: Toast) => {
    setToast(t);
    if (t) setTimeout(() => setToast((cur) => (cur === t ? null : cur)), 4000);
  }, []);

  const run = useCallback(
    (action: () => Promise<ActionResult>, onSuccess?: () => void) => {
      startTransition(async () => {
        const res = await action();
        if (res.ok) {
          notify(res.message ? { kind: "ok", text: res.message } : null);
          onSuccess?.();
        } else {
          notify({ kind: "error", text: res.error });
        }
      });
    },
    [notify],
  );

  return { toast, notify, run, pending };
}
