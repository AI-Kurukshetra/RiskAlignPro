"use client";

import { Bell, CalendarDays, Search, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { DemoBadge } from "@/components/demo-badge";
import { ProfileMenu } from "@/components/profile-menu";

export function TopHeader({
  email,
  demoMode,
}: {
  email: string;
  demoMode: boolean;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const today = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  function submitSearch() {
    const params = new URLSearchParams();
    if (query.trim()) {
      params.set("q", query.trim());
    }

    router.push(`/dashboard/clients${params.toString() ? `?${params.toString()}` : ""}`);
  }

  return (
    <header className="flex flex-col gap-5 border-b border-slate-200/80 bg-white/85 px-5 py-5 backdrop-blur lg:flex-row lg:items-center lg:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span>Advisor workspace</span>
          <span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:block" />
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="h-4 w-4" />
            {today}
          </span>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Risk alignment dashboard</h2>
          <DemoBadge enabled={demoMode} />
        </div>
        <p className="mt-2 max-w-2xl text-sm text-slate-500">
          Monitor suitability, portfolio drift, and recommendation quality from one operating view.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50/90 px-3 py-2 text-sm text-slate-500 shadow-sm">
          <Search className="h-4 w-4" />
          <input
            className="w-52 bg-transparent outline-none placeholder:text-slate-400"
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                submitSearch();
              }
            }}
            placeholder="Search clients or email"
            value={query}
          />
          <button
            className="rounded-xl bg-slate-950 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
            onClick={submitSearch}
            type="button"
          >
            Search
          </button>
        </div>
        <div className="hidden items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-50 to-emerald-50 px-4 py-3 text-sm font-medium text-slate-700 xl:flex">
          <Sparkles className="h-4 w-4 text-indigo-600" />
          Review misaligned households first
        </div>
        <button className="rounded-2xl border border-slate-200 bg-white p-3 text-slate-500 transition hover:bg-slate-50">
          <Bell className="h-4 w-4" />
        </button>
        <ProfileMenu email={email} demoMode={demoMode} />
      </div>
    </header>
  );
}
