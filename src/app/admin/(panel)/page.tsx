import type { Metadata } from "next";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import { getEventContent } from "@/lib/data";
import { getStore } from "@/lib/db";
import { GuestManager } from "./GuestManager";
import { PanelSkeleton } from "./PanelSkeleton";

export const metadata: Metadata = { title: "Daftar Tamu" };

async function GuestsPanel() {
  await requireAdmin();
  const [guests, content] = await Promise.all([getStore().listGuests(), getEventContent()]);
  return (
    <GuestManager
      guests={guests}
      waTemplate={content.share.waTemplate}
      siteUrl={process.env.NEXT_PUBLIC_SITE_URL ?? ""}
    />
  );
}

export default function GuestsPage() {
  return (
    <Suspense fallback={<PanelSkeleton />}>
      <GuestsPanel />
    </Suspense>
  );
}
