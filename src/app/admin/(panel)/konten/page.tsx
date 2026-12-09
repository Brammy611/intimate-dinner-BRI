import type { Metadata } from "next";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import { getEventContent } from "@/lib/data";
import { ContentEditor } from "./ContentEditor";
import { PanelSkeleton } from "../PanelSkeleton";

export const metadata: Metadata = { title: "Konten & Rundown" };

async function ContentPanel() {
  await requireAdmin();
  return <ContentEditor initial={await getEventContent()} />;
}

export default function ContentPage() {
  return (
    <Suspense fallback={<PanelSkeleton />}>
      <ContentPanel />
    </Suspense>
  );
}
