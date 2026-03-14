import Link from "next/link";

import { getDashboardSnapshot } from "@/services/advisor-service";

export default async function ReportsPage() {
  const snapshot = await getDashboardSnapshot();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.28em] text-indigo-600">Reporting</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950">Client-ready exports and advisor recommendations</h1>
      </div>

      <div className="grid gap-4">
        {snapshot.clientDetails.map((client) => (
          <div key={client.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-950">{client.name}</h2>
                <p className="mt-2 text-sm text-slate-500">
                  Risk {client.riskProfile?.risk_score ?? "--"} | Portfolio {client.riskAnalysis?.risk_score ?? "--"} | Alignment {client.alignmentResult?.alignment_score ?? "--"}
                </p>
              </div>
              <Link
                href={`/api/reports?clientId=${client.id}`}
                className="inline-flex rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Download PDF
              </Link>
            </div>
            <p className="mt-4 max-w-3xl text-sm text-slate-600">
              {client.alignmentResult?.recommendation ?? "Generate the risk profile and portfolio analysis to produce a recommendation."}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
