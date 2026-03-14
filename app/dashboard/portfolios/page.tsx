import { PortfolioManager } from "@/components/portfolio-manager";
import { getDashboardSnapshot } from "@/services/advisor-service";
import { listPortfolios } from "@/services/portfolio-service";

export default async function PortfoliosPage() {
  const snapshot = await getDashboardSnapshot();
  const portfolios = await listPortfolios();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.28em] text-indigo-600">Portfolio management</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950">Build model allocations and analyze risk alignment</h1>
      </div>

      <PortfolioManager clients={snapshot.clients} initialData={portfolios} />
    </div>
  );
}
