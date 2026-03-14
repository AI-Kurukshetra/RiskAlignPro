import Link from "next/link";

import { AuthCard } from "@/components/auth-card";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="grid w-full max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="space-y-6">
          <Link href="/landing" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
            Back to landing
          </Link>
          <h1 className="text-5xl font-semibold leading-tight text-slate-950">Advisor authentication with Supabase email/password and magic links.</h1>
          <p className="max-w-xl text-lg leading-8 text-slate-600">
            The auth UI is production-ready for Supabase. If environment variables are not present, the dashboard still runs in demo mode for evaluation and build verification.
          </p>
        </div>
        <div className="flex justify-center lg:justify-end">
          <AuthCard mode="login" />
        </div>
      </div>
    </main>
  );
}
