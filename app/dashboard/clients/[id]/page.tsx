import { notFound } from "next/navigation";

import { PortfolioChart } from "@/components/portfolio-chart";
import { RiskAlignmentGauge } from "@/components/risk-alignment-gauge";
import { RiskScoreCard } from "@/components/risk-score-card";
import { getDashboardSnapshot } from "@/services/advisor-service";

export default async function ClientDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const snapshot = await getDashboardSnapshot();
  const client = snapshot.clientDetails.find((item) => item.id === params.id);

  if (!client) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] bg-white p-6 shadow-soft">
        <p className="text-sm uppercase tracking-[0.28em] text-indigo-600">Client profile</p>
        <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-950">{client.name}</h1>
            <p className="mt-2 text-slate-500">{client.email}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Age</p>
              <p className="mt-1 text-xl font-semibold text-slate-950">{client.age}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Portfolio</p>
              <p className="mt-1 text-xl font-semibold text-slate-950">{client.portfolio?.name ?? "Pending"}</p>
            </div>
          </div>
        </div>
      </section>

      {client.riskProfile ? (
        <RiskScoreCard score={client.riskProfile.risk_score} category={client.riskProfile.risk_category} />
      ) : null}

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        {client.holdings.length ? <PortfolioChart holdings={client.holdings} /> : <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">No holdings available.</div>}
        {client.alignmentResult ? (
          <RiskAlignmentGauge
            alignmentScore={client.alignmentResult.alignment_score}
            clientRisk={client.alignmentResult.client_risk}
            portfolioRisk={client.alignmentResult.portfolio_risk}
            recommendation={client.alignmentResult.recommendation}
          />
        ) : (
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">No alignment result yet.</div>
        )}
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
        <p className="text-sm text-slate-500">Advisor recommendation</p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-950">Portfolio alignment guidance</h2>
        <p className="mt-4 max-w-3xl text-slate-600">
          {client.alignmentResult?.recommendation ?? "Complete the assessment and portfolio setup to generate a recommendation."}
        </p>
      </section>
    </div>
  );
}
