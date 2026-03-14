import Link from "next/link";

import { AuthCard } from "@/components/auth-card";

export default function SignupPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="grid w-full max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="space-y-6">
          <Link href="/landing" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
            Back to landing
          </Link>
          <h1 className="text-5xl font-semibold leading-tight text-slate-950">Create a new firm workspace and enable secure advisor access.</h1>
          <p className="max-w-xl text-lg leading-8 text-slate-600">
            After Supabase setup, signup uses email/password plus confirmation and magic-link flows. Until then, you can evaluate the platform through the seeded demo dashboard.
          </p>
        </div>
        <div className="flex justify-center lg:justify-end">
          <AuthCard mode="signup" />
        </div>
      </div>
    </main>
  );
}
