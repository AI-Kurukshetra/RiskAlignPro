export function DemoBadge({ enabled }: { enabled: boolean }) {
  if (!enabled) return null;

  return (
    <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
      Demo Mode
    </span>
  );
}
