import { DashboardStats } from "@/components/dashboard-stats";
import { PortfolioChart } from "@/components/portfolio-chart";
import { RiskAlignmentGauge } from "@/components/risk-alignment-gauge";
import { RiskDistributionChart } from "@/components/risk-distribution-chart";
import { ArrowUpRight, ShieldCheck, Wallet } from "lucide-react";
import { getDashboardSnapshot } from "@/services/advisor-service";

export default async function DashboardPage() {
  const snapshot = await getDashboardSnapshot();
  const featured = snapshot.clientDetails[0];
  const spotlightClient = snapshot.clientDetails
    .filter((client) => client.alignmentResult)
    .sort(
      (left, right) =>
        (left.alignmentResult?.alignment_score ?? 100) - (right.alignmentResult?.alignment_score ?? 100),
    )[0];

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 text-white shadow-soft">
        <div className="grid gap-8 px-6 py-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-indigo-200">Overview</p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight">Suitability intelligence for every client relationship.</h1>
            <p className="mt-3 max-w-2xl text-slate-300">
              Track assessment activity, portfolio risk drift, and alignment quality across your advisory book in one workspace.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <ShieldCheck className="h-5 w-5 text-emerald-300" />
                <p className="mt-3 text-sm text-slate-300">Suitability cadence</p>
                <p className="mt-1 text-xl font-semibold">{snapshot.stats.recentAssessments} updated</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <Wallet className="h-5 w-5 text-indigo-300" />
                <p className="mt-3 text-sm text-slate-300">Average alignment</p>
                <p className="mt-1 text-xl font-semibold">{snapshot.stats.averageAlignment}/100</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <ArrowUpRight className="h-5 w-5 text-amber-300" />
                <p className="mt-3 text-sm text-slate-300">Average risk number</p>
                <p className="mt-1 text-xl font-semibold">{snapshot.stats.averageRiskScore}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/12 to-white/4 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-300">Advisor account</p>
              <p className="mt-2 text-xl font-semibold">{snapshot.advisor.email}</p>
              <p className="mt-3 text-sm text-slate-300">
                {snapshot.stats.totalClients} households currently tracked across live assessment and portfolio workflows.
              </p>
            </div>

            <div className="rounded-[1.75rem] border border-amber-300/20 bg-amber-400/10 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-amber-100">Spotlight household</p>
              <p className="mt-2 text-xl font-semibold text-white">
                {spotlightClient?.name ?? "No client selected"}
              </p>
              <p className="mt-3 text-sm text-amber-50/90">
                {spotlightClient?.alignmentResult
                  ? `Lowest current alignment score: ${spotlightClient.alignmentResult.alignment_score}/100`
                  : "As live data expands, the most misaligned household will surface here first."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <DashboardStats stats={snapshot.stats} />

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <RiskDistributionChart data={snapshot.riskDistribution} />
        {featured?.alignmentResult ? (
          <RiskAlignmentGauge
            alignmentScore={featured.alignmentResult.alignment_score}
            clientRisk={featured.alignmentResult.client_risk}
            portfolioRisk={featured.alignmentResult.portfolio_risk}
            recommendation={featured.alignmentResult.recommendation}
          />
        ) : (
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <p className="text-sm text-slate-500">Alignment score</p>
            <h3 className="mt-2 text-xl font-semibold text-slate-950">No portfolio selected</h3>
          </div>
        )}
      </section>

      {featured?.holdings?.length ? <PortfolioChart holdings={featured.holdings} /> : null}
    </div>
  );
}
