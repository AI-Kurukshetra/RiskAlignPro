import { ClientTable } from "@/components/client-table";
import { getDashboardSnapshot } from "@/services/advisor-service";

export default async function ClientsPage({
  searchParams,
}: {
  searchParams?: {
    q?: string;
  };
}) {
  const snapshot = await getDashboardSnapshot();
  const query = searchParams?.q?.trim() ?? "";

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.28em] text-indigo-600">Client management</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950">Household roster and profile maintenance</h1>
        {query ? <p className="mt-2 text-sm text-slate-500">Showing results for &quot;{query}&quot;</p> : null}
      </div>

      <ClientTable initialClients={snapshot.clients} initialQuery={query} />
    </div>
  );
}
