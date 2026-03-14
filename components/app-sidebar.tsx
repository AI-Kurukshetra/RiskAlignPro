import Link from "next/link";
import { ClipboardList, FileText, LayoutDashboard, Users2, Wallet } from "lucide-react";

import { cn } from "@/utils/cn";

const items = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/clients", label: "Clients", icon: Users2 },
  { href: "/dashboard/assessment", label: "Assessments", icon: ClipboardList },
  { href: "/dashboard/portfolios", label: "Portfolios", icon: Wallet },
  { href: "/dashboard/reports", label: "Reports", icon: FileText },
];

export function AppSidebar({ pathname }: { pathname: string }) {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-slate-950 px-6 py-8 text-slate-100 lg:block">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/8 to-white/4 p-5">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">RiskAlign Pro</p>
        <h1 className="mt-3 text-2xl font-semibold">Advisor Command Center</h1>
        <p className="mt-2 text-sm text-slate-400">
          Assess client suitability, analyze portfolio drift, and produce action-ready reports.
        </p>
      </div>

      <nav className="mt-8 space-y-2">
        {items.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                active
                  ? "bg-indigo-500 text-white shadow-soft"
                  : "text-slate-300 hover:bg-white/5 hover:text-white",
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-10 rounded-3xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/15 to-emerald-500/10 p-5">
        <p className="text-xs uppercase tracking-[0.28em] text-indigo-200">Desk priority</p>
        <p className="mt-3 text-lg font-semibold text-white">Review households with the widest portfolio drift before next check-in.</p>
        <p className="mt-2 text-sm text-slate-300">
          Use the dashboard spotlight and alignment card to surface the next conversation to take.
        </p>
      </div>
    </aside>
  );
}
