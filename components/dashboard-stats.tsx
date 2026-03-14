import { ArrowUpRight, ShieldCheck, Users2, Waves } from "lucide-react";

import type { DashboardStats as DashboardStatsType } from "@/types/domain";

const cards = [
  {
    key: "totalClients",
    label: "Total clients",
    icon: Users2,
    accent: "from-indigo-600 via-indigo-500 to-indigo-400",
    tone: "text-indigo-700",
    surface: "bg-indigo-50 border-indigo-100",
    note: "Active advisory relationships",
  },
  {
    key: "recentAssessments",
    label: "Recent assessments",
    icon: ShieldCheck,
    accent: "from-emerald-600 via-emerald-500 to-teal-400",
    tone: "text-emerald-700",
    surface: "bg-emerald-50 border-emerald-100",
    note: "Fresh suitability updates",
  },
  {
    key: "averageAlignment",
    label: "Avg. alignment",
    icon: ArrowUpRight,
    accent: "from-slate-950 via-slate-800 to-slate-700",
    tone: "text-slate-800",
    surface: "bg-slate-100 border-slate-200",
    note: "Portfolio fit quality",
  },
  {
    key: "averageRiskScore",
    label: "Avg. risk number",
    icon: Waves,
    accent: "from-cyan-600 via-sky-500 to-indigo-500",
    tone: "text-sky-700",
    surface: "bg-sky-50 border-sky-100",
    note: "Client tolerance baseline",
  },
] as const;

export function DashboardStats({ stats }: { stats: DashboardStatsType }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        const value = stats[card.key];

        return (
          <div key={card.key} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
            <div className={`h-1.5 w-full bg-gradient-to-r ${card.accent}`} />
            <div className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">{card.label}</p>
                  <p className={`mt-4 text-4xl font-semibold tracking-tight ${card.tone}`}>{value}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{card.note}</p>
                </div>
                <div className={`rounded-2xl border p-3 shadow-sm ${card.surface}`}>
                  <Icon className={`h-5 w-5 ${card.tone}`} />
                </div>
              </div>

              <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${card.accent}`}
                  style={{
                    width: `${Math.max(18, Math.min(100, Number(value)))}%`,
                  }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
