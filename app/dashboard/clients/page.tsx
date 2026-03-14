import { ClientTable } from "@/components/client-table";
import { getDashboardSnapshot } from "@/services/advisor-service";

export default async function ClientsPage() {
  const snapshot = await getDashboardSnapshot();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.28em] text-indigo-600">Client management</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950">Household roster and profile maintenance</h1>
      </div>

      <ClientTable initialClients={snapshot.clients} />
    </div>
  );
}
