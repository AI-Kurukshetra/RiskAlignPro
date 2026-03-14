import type { RiskCategory } from "@/types/domain";

const tones: Record<RiskCategory, string> = {
  Conservative: "bg-sky-50 text-sky-700 border-sky-200",
  Moderate: "bg-indigo-50 text-indigo-700 border-indigo-200",
  Growth: "bg-amber-50 text-amber-700 border-amber-200",
  Aggressive: "bg-rose-50 text-rose-700 border-rose-200",
};

export function RiskScoreCard({
  score,
  category,
  label = "Risk number",
}: {
  score: number;
  category: RiskCategory;
  label?: string;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft">
      <p className="text-sm text-slate-500">{label}</p>
      <div className="mt-4 flex items-end justify-between gap-4">
        <div>
          <p className="text-4xl font-semibold text-slate-950">{score}</p>
          <p className="mt-1 text-sm text-slate-500">Weighted 1-100 client risk scale</p>
        </div>
        <span className={`rounded-full border px-3 py-2 text-sm font-semibold ${tones[category]}`}>{category}</span>
      </div>
    </div>
  );
}
