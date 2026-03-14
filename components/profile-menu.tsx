"use client";

import { ChevronDown, LogOut, UserCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export function ProfileMenu({
  email,
  demoMode,
}: {
  email: string;
  demoMode: boolean;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);

    if (isSupabaseConfigured()) {
      const supabase = createSupabaseBrowserClient();
      await supabase.auth.signOut();
    }

    setOpen(false);
    setLoading(false);
    router.replace("/login");
    router.refresh();
  }

  return (
    <div className="relative">
      <button
        className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-left transition hover:bg-slate-50"
        onClick={() => setOpen((current) => !current)}
        type="button"
      >
        <div className="rounded-xl bg-slate-100 p-2 text-slate-700">
          <UserCircle2 className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-slate-400">My profile</p>
          <p className="max-w-[180px] truncate text-sm font-medium text-slate-900">{email}</p>
        </div>
        <ChevronDown className="h-4 w-4 text-slate-400" />
      </button>

      {open ? (
        <div className="absolute right-0 z-20 mt-3 w-72 rounded-3xl border border-slate-200 bg-white p-4 shadow-soft">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Advisor account</p>
            <p className="mt-2 text-sm font-semibold text-slate-950">{email}</p>
            <p className="mt-2 text-sm text-slate-500">
              {demoMode
                ? "Demo mode is active. Logout returns you to the login screen."
                : "Authenticated with Supabase Auth."}
            </p>
          </div>

          <button
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
            disabled={loading}
            onClick={handleLogout}
            type="button"
          >
            <LogOut className="h-4 w-4" />
            {loading ? "Signing out..." : "Logout"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
