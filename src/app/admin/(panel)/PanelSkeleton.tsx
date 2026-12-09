export function PanelSkeleton() {
  return (
    <div className="animate-pulse space-y-4" aria-busy aria-label="Memuat">
      <div className="h-8 w-48 rounded-lg bg-slate-200" />
      <div className="h-12 rounded-xl bg-slate-200" />
      <div className="h-80 rounded-2xl bg-slate-200" />
    </div>
  );
}
