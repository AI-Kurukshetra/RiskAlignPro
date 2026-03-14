import { ArrowUpRight, ShieldCheck, Users2, Waves } from "lucide-react";

import type { DashboardStats as DashboardStatsType } from "@/types/domain";

const cards = [
  {
    key: "totalClients",
    label: "Total clients",
    icon: Users2,
    accent: "from-indigo-600 via-indigo-500 to-indigo-400",
    note: "Active advisory relationships",
  },
  {
    key: "recentAssessments",
    label: "Recent assessments",
    icon: ShieldCheck,
    accent: "from-emerald-600 via-emerald-500 to-teal-400",
    note: "Fresh suitability updates",
  },
  {
    key: "averageAlignment",
    label: "Avg. alignment",
    icon: ArrowUpRight,
    accent: "from-slate-950 via-slate-800 to-slate-700",
    note: "Portfolio fit quality",
  },
  {
    key: "averageRiskScore",
    label: "Avg. risk number",
    icon: Waves,
    accent: "from-cyan-600 via-sky-500 to-indigo-500",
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
          <div key={card.key} className={`overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br ${card.accent} p-[1px] shadow-soft`}>
            <div className="rounded-[calc(1.5rem-1px)] bg-white/92 p-5 backdrop-blur">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500">{card.label}</p>
                  <p className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">{value}</p>
                  <p className="mt-2 text-sm text-slate-500">{card.note}</p>
                </div>
                <div className={`rounded-2xl bg-gradient-to-br ${card.accent} p-3 text-white shadow-lg`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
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
