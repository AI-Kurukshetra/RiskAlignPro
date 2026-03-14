import { getMockDb } from "@/lib/mock-db";
import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { resolveAdvisorContext } from "@/services/advisor-context";
import type { ClientDetail, DashboardSnapshot } from "@/types/domain";

function buildClientDetails(snapshot: DashboardSnapshot["clientDetails"]) {
  return snapshot;
}

export async function getDashboardSnapshot(): Promise<DashboardSnapshot> {
  if (!isSupabaseConfigured()) {
    const db = await getMockDb();

    const clientDetails: ClientDetail[] = db.clients.map((client) => {
      const portfolio = db.portfolios.find((item) => item.client_id === client.id);
      const holdings = db.holdings.filter((item) => item.portfolio_id === portfolio?.id);

      return {
        ...client,
        riskProfile: db.riskProfiles.find((item) => item.client_id === client.id),
        portfolio,
        holdings,
        riskAnalysis: db.riskAnalysis.find((item) => item.portfolio_id === portfolio?.id),
        alignmentResult: db.alignmentResults.find((item) => item.portfolio_id === portfolio?.id),
      };
    });

    const averageAlignment =
      clientDetails.reduce((sum, detail) => sum + (detail.alignmentResult?.alignment_score ?? 0), 0) /
      Math.max(clientDetails.length, 1);
    const averageRiskScore =
      clientDetails.reduce((sum, detail) => sum + (detail.riskProfile?.risk_score ?? 0), 0) /
      Math.max(clientDetails.length, 1);

    return {
      advisor: db.advisor,
      stats: {
        totalClients: db.clients.length,
        recentAssessments: db.riskProfiles.length,
        averageAlignment: Math.round(averageAlignment),
        averageRiskScore: Math.round(averageRiskScore),
      },
      clients: db.clients,
      clientDetails: buildClientDetails(clientDetails),
      questionnaire: db.questionnaires[0],
      questions: db.questions,
      riskDistribution: [
        "Conservative",
        "Moderate",
        "Growth",
        "Aggressive",
      ].map((category) => ({
        category: category as ClientDetail["riskProfile"]["risk_category"],
        count: db.riskProfiles.filter((profile) => profile.risk_category === category).length,
      })),
    };
  }

  const supabase = createSupabaseServerClient();
  const { advisorId, advisorEmail } = await resolveAdvisorContext();

  const [
    clientsResult,
    questionnaireResult,
    questionsResult,
    profilesResult,
    portfoliosResult,
    holdingsResult,
    analysesResult,
    alignmentsResult,
  ] = await Promise.all([
    supabase.from("clients").select("*").eq("advisor_id", advisorId).order("created_at", { ascending: false }),
    supabase.from("questionnaires").select("*").order("created_at", { ascending: true }).limit(1).single(),
    supabase.from("questions").select("*").order("id", { ascending: true }),
    supabase.from("risk_profiles").select("*"),
    supabase.from("portfolios").select("*"),
    supabase.from("holdings").select("*"),
    supabase.from("risk_analysis").select("*"),
    supabase.from("alignment_results").select("*"),
  ]);

  const clients = (clientsResult.data ?? []) as DashboardSnapshot["clients"];
  const questionList = (questionsResult.data ?? []).map((question) => ({
    ...question,
    options: [
      { label: "Strongly disagree", value: 1 },
      { label: "Disagree", value: 2 },
      { label: "Neutral", value: 3 },
      { label: "Agree", value: 4 },
      { label: "Strongly agree", value: 5 },
    ],
  }));

  const clientDetails: ClientDetail[] = clients.map((client) => {
    const portfolio = (portfoliosResult.data ?? []).find((item) => item.client_id === client.id);
    return {
      ...client,
      riskProfile: (profilesResult.data ?? []).find((item) => item.client_id === client.id),
      portfolio,
      holdings: (holdingsResult.data ?? []).filter((item) => item.portfolio_id === portfolio?.id),
      riskAnalysis: (analysesResult.data ?? []).find((item) => item.portfolio_id === portfolio?.id),
      alignmentResult: (alignmentsResult.data ?? []).find((item) => item.portfolio_id === portfolio?.id),
    };
  });

  const averageAlignment =
    clientDetails.reduce((sum, detail) => sum + (detail.alignmentResult?.alignment_score ?? 0), 0) /
    Math.max(clientDetails.length, 1);
  const averageRiskScore =
    clientDetails.reduce((sum, detail) => sum + (detail.riskProfile?.risk_score ?? 0), 0) /
    Math.max(clientDetails.length, 1);

  return {
    advisor: {
      id: advisorId,
      email: advisorEmail,
      created_at: new Date().toISOString(),
    },
    stats: {
      totalClients: clients.length,
      recentAssessments: (profilesResult.data ?? []).length,
      averageAlignment: Math.round(averageAlignment),
      averageRiskScore: Math.round(averageRiskScore),
    },
    clients,
    clientDetails,
    questionnaire: (questionnaireResult.data ?? {
      id: "questionnaire-core",
      title: "Core Investor Risk Alignment Survey",
      created_at: new Date().toISOString(),
    }) as DashboardSnapshot["questionnaire"],
    questions: questionList,
    riskDistribution: [
      "Conservative",
      "Moderate",
      "Growth",
      "Aggressive",
    ].map((category) => ({
      category: category as ClientDetail["riskProfile"]["risk_category"],
      count: clientDetails.filter((detail) => detail.riskProfile?.risk_category === category).length,
    })),
  };
}
