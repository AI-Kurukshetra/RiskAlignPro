import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, Wallet } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-indigo-200">RiskAlign Pro</p>
            <p className="mt-2 text-sm text-slate-300">Intelligent risk assessment and portfolio optimization for advisors.</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-slate-200 hover:bg-white/5">
              Login
            </Link>
            <Link href="/dashboard" className="rounded-full bg-indigo-500 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-400">
              Open demo
            </Link>
          </div>
        </header>

        <section className="relative mt-20 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-indigo-100">
              Built for fiduciary clarity
            </p>
            <h1 className="mt-8 max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
              Align client risk tolerance with portfolio construction before drift turns into exposure.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              RiskAlign Pro helps advisory teams score client suitability, analyze portfolio volatility and diversification, and generate board-ready alignment reports.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/signup" className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-4 text-sm font-semibold text-slate-950 hover:bg-emerald-400">
                Start advisor workspace
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/dashboard" className="rounded-full border border-white/10 px-6 py-4 text-sm font-semibold text-white hover:bg-white/5">
                Explore dashboard
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-indigo-500/30 via-transparent to-emerald-500/20 blur-3xl" />
            <div className="relative rounded-[2.5rem] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white/10 p-5">
                  <ShieldCheck className="h-8 w-8 text-emerald-300" />
                  <h3 className="mt-4 text-xl font-semibold">Risk profiling</h3>
                  <p className="mt-2 text-sm text-slate-300">Weighted questionnaires convert qualitative answers into a 1-100 risk number.</p>
                </div>
                <div className="rounded-3xl bg-white/10 p-5">
                  <Wallet className="h-8 w-8 text-indigo-300" />
                  <h3 className="mt-4 text-xl font-semibold">Portfolio analytics</h3>
                  <p className="mt-2 text-sm text-slate-300">Volatility, diversification, and alignment scoring with clear over-risk and under-risk alerts.</p>
                </div>
                <div className="rounded-3xl bg-white/10 p-5 sm:col-span-2">
                  <Sparkles className="h-8 w-8 text-amber-300" />
                  <h3 className="mt-4 text-xl font-semibold">Advisor reporting</h3>
                  <p className="mt-2 text-sm text-slate-300">Generate downloadable PDF summaries for client files, investment committees, and recommendation follow-up.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
