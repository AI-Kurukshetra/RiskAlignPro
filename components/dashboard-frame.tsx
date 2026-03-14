"use client";

import { usePathname } from "next/navigation";

import { AppSidebar } from "@/components/app-sidebar";

export function DashboardFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-slate-100">
      <AppSidebar pathname={pathname} />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
