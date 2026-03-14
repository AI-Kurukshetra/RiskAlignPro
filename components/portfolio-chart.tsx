"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import type { Holding } from "@/types/domain";

const colors = ["#4f46e5", "#0f172a", "#10b981", "#94a3b8", "#818cf8", "#22c55e"];

export function PortfolioChart({ holdings }: { holdings: Holding[] }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft">
      <div>
        <p className="text-sm text-slate-500">Portfolio composition</p>
        <h3 className="mt-1 text-xl font-semibold text-slate-950">Strategic holdings mix</h3>
      </div>

      <div className="mt-6 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={holdings} dataKey="allocation_percent" nameKey="ticker" innerRadius={70} outerRadius={110} paddingAngle={3}>
              {holdings.map((holding, index) => (
                <Cell key={holding.id} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value: number) => [`${value}%`, "Allocation"]} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {holdings.map((holding, index) => (
          <div key={holding.id} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm">
            <div className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: colors[index % colors.length] }} />
              <span className="font-medium text-slate-900">{holding.ticker}</span>
            </div>
            <span className="text-slate-500">{holding.allocation_percent}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
