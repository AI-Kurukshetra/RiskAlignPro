"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { usePortfolios } from "@/hooks/use-portfolios";
import type { Client, Holding } from "@/types/domain";

type PortfolioRow = {
  id: string;
  client_id: string;
  name: string;
  holdings: Holding[];
  riskAnalysis?: {
    risk_score: number;
    volatility: number;
    diversification_score: number;
  };
  alignment?: {
    alignment_score: number;
    recommendation: string;
  };
};

const defaultHoldings = [
  { ticker: "VTI", allocation_percent: 40 },
  { ticker: "BND", allocation_percent: 30 },
  { ticker: "VXUS", allocation_percent: 20 },
  { ticker: "VNQ", allocation_percent: 10 },
];

export function PortfolioManager({
  clients,
  initialData,
}: {
  clients: Client[];
  initialData: PortfolioRow[];
}) {
  const router = useRouter();
  const { data: portfolios } = usePortfolios(initialData);
  const [clientId, setClientId] = useState(clients[0]?.id ?? "");
  const [name, setName] = useState("Core Allocation");
  const [rows, setRows] = useState(defaultHoldings);
  const [submitting, setSubmitting] = useState(false);

  async function savePortfolio() {
    setSubmitting(true);
    await fetch("/api/portfolios", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clientId,
        name,
        holdings: rows,
      }),
    });
    setSubmitting(false);
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr_auto]">
          <label className="text-sm font-medium text-slate-700">
            Client
            <select
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
              value={clientId}
              onChange={(event) => setClientId(event.target.value)}
            >
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium text-slate-700">
            Portfolio name
            <input
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>
          <button
            className="self-end rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
            onClick={savePortfolio}
            disabled={submitting || !clientId}
          >
            {submitting ? "Analyzing..." : "Save portfolio"}
          </button>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {rows.map((holding, index) => (
            <div key={`${holding.ticker}-${index}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-sm font-medium text-slate-700">
                  Ticker
                  <input
                    className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
                    value={holding.ticker}
                    onChange={(event) =>
                      setRows((current) =>
                        current.map((item, rowIndex) =>
                          rowIndex === index ? { ...item, ticker: event.target.value.toUpperCase() } : item,
                        ),
                      )
                    }
                  />
                </label>
                <label className="text-sm font-medium text-slate-700">
                  Allocation %
                  <input
                    className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
                    type="number"
                    value={holding.allocation_percent}
                    onChange={(event) =>
                      setRows((current) =>
                        current.map((item, rowIndex) =>
                          rowIndex === index ? { ...item, allocation_percent: Number(event.target.value) } : item,
                        ),
                      )
                    }
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {portfolios.map((portfolio) => (
          <div key={portfolio.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">Portfolio</p>
                <h3 className="mt-1 text-xl font-semibold text-slate-950">{portfolio.name}</h3>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
                {portfolio.alignment?.alignment_score ?? 0} aligned
              </span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 px-4 py-3">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Risk</p>
                <p className="mt-1 text-2xl font-semibold text-slate-950">{portfolio.riskAnalysis?.risk_score ?? "--"}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 px-4 py-3">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Volatility</p>
                <p className="mt-1 text-2xl font-semibold text-slate-950">{portfolio.riskAnalysis?.volatility ?? "--"}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 px-4 py-3">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Diversification</p>
                <p className="mt-1 text-2xl font-semibold text-slate-950">{portfolio.riskAnalysis?.diversification_score ?? "--"}</p>
              </div>
            </div>
            <p className="mt-5 text-sm text-slate-600">
              {portfolio.alignment?.recommendation ?? "Save a portfolio to generate an alignment recommendation."}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
