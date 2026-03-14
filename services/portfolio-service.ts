import { getMockDb, saveMockPortfolio } from "@/lib/mock-db";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { resolveAdvisorContext } from "@/services/advisor-context";
import type { PortfolioPayload } from "@/types/domain";
import { getMockMarketData } from "@/services/market-data";
import { calculateAlignment } from "@/utils/alignment";
import { calculatePortfolioRisk } from "@/utils/portfolio";

export async function listPortfolios() {
  if (!isSupabaseConfigured()) {
    const db = await getMockDb();
    return db.portfolios.map((portfolio) => ({
      ...portfolio,
      holdings: db.holdings.filter((holding) => holding.portfolio_id === portfolio.id),
      riskAnalysis: db.riskAnalysis.find((analysis) => analysis.portfolio_id === portfolio.id),
      alignment: db.alignmentResults.find((alignment) => alignment.portfolio_id === portfolio.id),
    }));
  }

  const supabase = createSupabaseServerClient();
  const { advisorId } = await resolveAdvisorContext();
  const { data: clients } = await supabase.from("clients").select("id").eq("advisor_id", advisorId);
  const clientIds = (clients ?? []).map((client) => client.id);

  if (!clientIds.length) {
    return [];
  }

  const [{ data: portfolios }, { data: holdings }, { data: riskAnalysis }, { data: alignments }] = await Promise.all([
    supabase.from("portfolios").select("*").in("client_id", clientIds),
    supabase.from("holdings").select("*"),
    supabase.from("risk_analysis").select("*"),
    supabase.from("alignment_results").select("*"),
  ]);

  return (portfolios ?? []).map((portfolio) => ({
    ...portfolio,
    holdings: (holdings ?? []).filter((holding) => holding.portfolio_id === portfolio.id),
    riskAnalysis: (riskAnalysis ?? []).find((analysis) => analysis.portfolio_id === portfolio.id),
    alignment: (alignments ?? []).find((alignment) => alignment.portfolio_id === portfolio.id),
  }));
}

export async function savePortfolio(payload: PortfolioPayload) {
  if (!isSupabaseConfigured()) {
    return saveMockPortfolio(payload.clientId, payload.name, payload.holdings);
  }

  const supabase = createSupabaseAdminClient();
  const securities = await getMockMarketData();
  const now = new Date().toISOString();

  const existingPortfolio = await supabase
    .from("portfolios")
    .select("*")
    .eq("client_id", payload.clientId)
    .maybeSingle();

  const portfolio =
    existingPortfolio.data ??
    (
      await supabase
        .from("portfolios")
        .insert({
          client_id: payload.clientId,
          name: payload.name,
          created_at: now,
        })
        .select("*")
        .single()
    ).data;

  if (!portfolio) {
    throw new Error("Portfolio could not be created.");
  }

  await supabase.from("portfolios").update({ name: payload.name }).eq("id", portfolio.id);
  await supabase.from("holdings").delete().eq("portfolio_id", portfolio.id);
  await supabase.from("holdings").insert(
    payload.holdings.map((holding) => ({
      portfolio_id: portfolio.id,
      ticker: holding.ticker.toUpperCase(),
      allocation_percent: holding.allocation_percent,
    })),
  );

  const analysis = calculatePortfolioRisk(
    payload.holdings.map((holding, index) => ({
      id: `holding-${index}`,
      portfolio_id: portfolio.id,
      ...holding,
    })),
    securities,
  );

  const profile = await supabase
    .from("risk_profiles")
    .select("*")
    .eq("client_id", payload.clientId)
    .maybeSingle();
  const alignment = calculateAlignment(profile.data?.risk_score ?? 50, analysis.riskScore);

  await supabase.from("risk_analysis").upsert({
    portfolio_id: portfolio.id,
    volatility: analysis.volatility,
    risk_score: analysis.riskScore,
    diversification_score: analysis.diversificationScore,
  });

  await supabase.from("alignment_results").upsert({
    portfolio_id: portfolio.id,
    client_risk: profile.data?.risk_score ?? 50,
    portfolio_risk: analysis.riskScore,
    alignment_score: alignment.alignmentScore,
    recommendation: alignment.recommendation,
  });

  return {
    portfolio,
    analysis,
    alignment,
  };
}

export async function getRebalancingPlan(portfolioId: string) {
  const portfolios = await listPortfolios();
  const portfolio = portfolios.find((item) => item.id === portfolioId);

  if (!portfolio) {
    return {
      actions: [],
      targetRisk: 50,
    };
  }

  const clientRisk = portfolio.alignment?.client_risk ?? 50;
  const portfolioRisk = portfolio.riskAnalysis?.risk_score ?? 50;
  const delta = portfolioRisk - clientRisk;

  const actions =
    delta > 7
      ? [
          "Reduce allocation to the highest-beta position by 5%.",
          "Reallocate 5% to core bonds or short-duration fixed income.",
          "Review concentration in the largest equity sleeve.",
        ]
      : delta < -7
        ? [
            "Increase equity exposure through diversified broad-market ETFs.",
            "Shift 5% from fixed income to global equities.",
            "Consider a growth sleeve that matches the client horizon.",
          ]
        : [
            "Maintain current asset mix.",
            "Rebalance back to strategic targets quarterly.",
            "Monitor client objectives and market drift.",
          ];

  return {
    targetRisk: clientRisk,
    actions,
  };
}
