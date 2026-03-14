import { DashboardFrame } from "@/components/dashboard-frame";
import { SupabaseRealtimeSync } from "@/components/supabase-realtime-sync";
import { TopHeader } from "@/components/top-header";
import { isSupabaseConfigured } from "@/lib/env";
import { getDashboardSnapshot } from "@/services/advisor-service";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const snapshot = await getDashboardSnapshot();

  return (
    <DashboardFrame>
      <SupabaseRealtimeSync />
      <TopHeader email={snapshot.advisor.email} demoMode={!isSupabaseConfigured()} />
      <div className="p-5 lg:p-8">{children}</div>
    </DashboardFrame>
  );
}
