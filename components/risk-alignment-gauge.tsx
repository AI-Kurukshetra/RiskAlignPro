"use client";

function getAlignmentTone(score: number) {
  if (score >= 80) {
    return {
      label: "Strong alignment",
      accent: "text-emerald-600",
      fill: "#10b981",
      chip: "bg-emerald-50 text-emerald-700 border-emerald-200",
    };
  }

  if (score >= 60) {
    return {
      label: "Watch closely",
      accent: "text-amber-600",
      fill: "#f59e0b",
      chip: "bg-amber-50 text-amber-700 border-amber-200",
    };
  }

  return {
    label: "Misaligned",
    accent: "text-rose-600",
    fill: "#f43f5e",
    chip: "bg-rose-50 text-rose-700 border-rose-200",
  };
}

function getDriftTone(drift: number) {
  if (drift > 0) return "text-rose-300";
  if (drift < 0) return "text-emerald-300";
  return "text-slate-200";
}

export function RiskAlignmentGauge({
  alignmentScore,
  clientRisk,
  portfolioRisk,
  recommendation,
}: {
  alignmentScore: number;
  clientRisk: number;
  portfolioRisk: number;
  recommendation?: string;
}) {
  const tone = getAlignmentTone(alignmentScore);
  const drift = portfolioRisk - clientRisk;
  const radius = 78;
  const circumference = Math.PI * radius;
  const progress = circumference - (alignmentScore / 100) * circumference;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">Alignment score</p>
          <h3 className="mt-1 text-xl font-semibold text-slate-950">Client vs portfolio fit</h3>
        </div>
        <span className={`rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-[0.24em] ${tone.chip}`}>
          {tone.label}
        </span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="rounded-[2rem] bg-slate-950 p-5 text-white">
          <div className="relative mx-auto h-52 w-full max-w-[260px]">
            <svg viewBox="0 0 220 140" className="h-full w-full">
              <path
                d="M 32 110 A 78 78 0 0 1 188 110"
                fill="none"
                stroke="#334155"
                strokeWidth="18"
                strokeLinecap="round"
              />
              <path
                d="M 32 110 A 78 78 0 0 1 188 110"
                fill="none"
                stroke={tone.fill}
                strokeWidth="18"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={progress}
              />
            </svg>

            <div className="absolute inset-x-0 bottom-5 text-center">
              <p className="text-5xl font-semibold">{alignmentScore}</p>
              <p className="mt-1 text-sm text-slate-300">alignment score</p>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-sm">
            <span className="text-slate-300">Risk drift</span>
            <span className={`font-semibold ${getDriftTone(drift)}`}>
              {drift > 0 ? `+${drift}` : drift}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 px-4 py-4 text-sm">
              <p className="text-slate-500">Client risk</p>
              <p className="mt-1 text-2xl font-semibold text-slate-950">{clientRisk}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.24em] text-slate-400">Target suitability</p>
            </div>
            <div className="rounded-2xl bg-slate-50 px-4 py-4 text-sm">
              <p className="text-slate-500">Portfolio risk</p>
              <p className="mt-1 text-2xl font-semibold text-slate-950">{portfolioRisk}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.24em] text-slate-400">Current exposure</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Recommendation</p>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              {recommendation ?? "Complete the portfolio analysis to generate a recommendation."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
