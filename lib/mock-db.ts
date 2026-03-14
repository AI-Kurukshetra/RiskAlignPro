import { DEFAULT_ANSWER_OPTIONS, DEMO_ADVISOR_EMAIL, DEMO_ADVISOR_ID } from "@/lib/constants";
import type {
  AdvisorUser,
  AlignmentResult,
  Client,
  Holding,
  Portfolio,
  Question,
  Questionnaire,
  ResponseRecord,
  RiskAnalysis,
  RiskProfile,
} from "@/types/domain";
import { calculateAlignment } from "@/utils/alignment";
import { calculatePortfolioRisk } from "@/utils/portfolio";
import { calculateRiskScore } from "@/utils/risk";
import { getMockMarketData } from "@/services/market-data";

type MockDatabase = {
  advisor: AdvisorUser;
  clients: Client[];
  questionnaires: Questionnaire[];
  questions: Question[];
  responses: ResponseRecord[];
  riskProfiles: RiskProfile[];
  portfolios: Portfolio[];
  holdings: Holding[];
  riskAnalysis: RiskAnalysis[];
  alignmentResults: AlignmentResult[];
};

declare global {
  // eslint-disable-next-line no-var
  var __riskAlignMockDb__: MockDatabase | undefined;
}

function makeId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

async function seedDatabase(): Promise<MockDatabase> {
  const now = new Date().toISOString();
  const questionnaireId = "questionnaire-core";

  const advisor: AdvisorUser = {
    id: DEMO_ADVISOR_ID,
    email: DEMO_ADVISOR_EMAIL,
    created_at: now,
  };

  const clients: Client[] = [
    {
      id: "client-ava",
      advisor_id: advisor.id,
      name: "Ava Reynolds",
      email: "ava.reynolds@example.com",
      age: 42,
      created_at: now,
    },
    {
      id: "client-daniel",
      advisor_id: advisor.id,
      name: "Daniel Ortiz",
      email: "daniel.ortiz@example.com",
      age: 57,
      created_at: now,
    },
    {
      id: "client-mei",
      advisor_id: advisor.id,
      name: "Mei Chen",
      email: "mei.chen@example.com",
      age: 35,
      created_at: now,
    },
  ];

  const questionnaires: Questionnaire[] = [
    {
      id: questionnaireId,
      title: "Core Investor Risk Alignment Survey",
      created_at: now,
    },
  ];

  const questions: Question[] = [
    {
      id: "q-time-horizon",
      questionnaire_id: questionnaireId,
      question_text: "I can keep my portfolio invested for at least seven years without needing major withdrawals.",
      weight: 1.2,
      options: DEFAULT_ANSWER_OPTIONS,
    },
    {
      id: "q-volatility",
      questionnaire_id: questionnaireId,
      question_text: "Short-term declines of 15% to 20% would not cause me to abandon my investment plan.",
      weight: 1.4,
      options: DEFAULT_ANSWER_OPTIONS,
    },
    {
      id: "q-income",
      questionnaire_id: questionnaireId,
      question_text: "My primary goal is long-term growth rather than current income.",
      weight: 1.1,
      options: DEFAULT_ANSWER_OPTIONS,
    },
    {
      id: "q-experience",
      questionnaire_id: questionnaireId,
      question_text: "I understand how diversified equity portfolios behave across market cycles.",
      weight: 0.9,
      options: DEFAULT_ANSWER_OPTIONS,
    },
    {
      id: "q-capacity",
      questionnaire_id: questionnaireId,
      question_text: "My overall financial situation allows me to accept higher risk in pursuit of higher returns.",
      weight: 1.4,
      options: DEFAULT_ANSWER_OPTIONS,
    },
  ];

  const responses: ResponseRecord[] = [
    { id: makeId("resp"), client_id: "client-ava", question_id: "q-time-horizon", answer_value: 4 },
    { id: makeId("resp"), client_id: "client-ava", question_id: "q-volatility", answer_value: 4 },
    { id: makeId("resp"), client_id: "client-ava", question_id: "q-income", answer_value: 5 },
    { id: makeId("resp"), client_id: "client-ava", question_id: "q-experience", answer_value: 3 },
    { id: makeId("resp"), client_id: "client-ava", question_id: "q-capacity", answer_value: 4 },
    { id: makeId("resp"), client_id: "client-daniel", question_id: "q-time-horizon", answer_value: 2 },
    { id: makeId("resp"), client_id: "client-daniel", question_id: "q-volatility", answer_value: 2 },
    { id: makeId("resp"), client_id: "client-daniel", question_id: "q-income", answer_value: 2 },
    { id: makeId("resp"), client_id: "client-daniel", question_id: "q-experience", answer_value: 3 },
    { id: makeId("resp"), client_id: "client-daniel", question_id: "q-capacity", answer_value: 2 },
    { id: makeId("resp"), client_id: "client-mei", question_id: "q-time-horizon", answer_value: 5 },
    { id: makeId("resp"), client_id: "client-mei", question_id: "q-volatility", answer_value: 4 },
    { id: makeId("resp"), client_id: "client-mei", question_id: "q-income", answer_value: 4 },
    { id: makeId("resp"), client_id: "client-mei", question_id: "q-experience", answer_value: 5 },
    { id: makeId("resp"), client_id: "client-mei", question_id: "q-capacity", answer_value: 5 },
  ];

  const riskProfiles: RiskProfile[] = clients.map((client) => {
    const clientResponses = responses.filter((response) => response.client_id === client.id);
    const result = calculateRiskScore(questions, clientResponses);

    return {
      id: makeId("risk-profile"),
      client_id: client.id,
      risk_score: result.score,
      risk_category: result.category,
      created_at: now,
    };
  });

  const portfolios: Portfolio[] = [
    { id: "portfolio-ava", client_id: "client-ava", name: "Balanced Growth Sleeve", created_at: now },
    { id: "portfolio-daniel", client_id: "client-daniel", name: "Retirement Income Core", created_at: now },
    { id: "portfolio-mei", client_id: "client-mei", name: "High Conviction Growth", created_at: now },
  ];

  const holdings: Holding[] = [
    { id: makeId("holding"), portfolio_id: "portfolio-ava", ticker: "VTI", allocation_percent: 40 },
    { id: makeId("holding"), portfolio_id: "portfolio-ava", ticker: "BND", allocation_percent: 30 },
    { id: makeId("holding"), portfolio_id: "portfolio-ava", ticker: "VXUS", allocation_percent: 20 },
    { id: makeId("holding"), portfolio_id: "portfolio-ava", ticker: "VNQ", allocation_percent: 10 },
    { id: makeId("holding"), portfolio_id: "portfolio-daniel", ticker: "BND", allocation_percent: 55 },
    { id: makeId("holding"), portfolio_id: "portfolio-daniel", ticker: "SCHD", allocation_percent: 30 },
    { id: makeId("holding"), portfolio_id: "portfolio-daniel", ticker: "VNQ", allocation_percent: 15 },
    { id: makeId("holding"), portfolio_id: "portfolio-mei", ticker: "QQQ", allocation_percent: 45 },
    { id: makeId("holding"), portfolio_id: "portfolio-mei", ticker: "VTI", allocation_percent: 25 },
    { id: makeId("holding"), portfolio_id: "portfolio-mei", ticker: "VXUS", allocation_percent: 20 },
    { id: makeId("holding"), portfolio_id: "portfolio-mei", ticker: "VNQ", allocation_percent: 10 },
  ];

  const securities = await getMockMarketData();

  const riskAnalysis: RiskAnalysis[] = portfolios.map((portfolio) => {
    const portfolioHoldings = holdings.filter((holding) => holding.portfolio_id === portfolio.id);
    const analysis = calculatePortfolioRisk(portfolioHoldings, securities);

    return {
      id: makeId("analysis"),
      portfolio_id: portfolio.id,
      volatility: analysis.volatility,
      risk_score: analysis.riskScore,
      diversification_score: analysis.diversificationScore,
    };
  });

  const alignmentResults: AlignmentResult[] = portfolios.map((portfolio) => {
    const profile = riskProfiles.find((item) => item.client_id === portfolio.client_id);
    const analysis = riskAnalysis.find((item) => item.portfolio_id === portfolio.id);
    const alignment = calculateAlignment(profile?.risk_score ?? 50, analysis?.risk_score ?? 50);

    return {
      id: makeId("align"),
      portfolio_id: portfolio.id,
      client_risk: profile?.risk_score ?? 50,
      portfolio_risk: analysis?.risk_score ?? 50,
      alignment_score: alignment.alignmentScore,
      recommendation: alignment.recommendation,
    };
  });

  return {
    advisor,
    clients,
    questionnaires,
    questions,
    responses,
    riskProfiles,
    portfolios,
    holdings,
    riskAnalysis,
    alignmentResults,
  };
}

export async function getMockDb() {
  if (!globalThis.__riskAlignMockDb__) {
    globalThis.__riskAlignMockDb__ = await seedDatabase();
  }

  return globalThis.__riskAlignMockDb__;
}

export async function createMockClient(input: Pick<Client, "name" | "email" | "age" | "advisor_id">) {
  const db = await getMockDb();
  const client: Client = {
    id: makeId("client"),
    created_at: new Date().toISOString(),
    ...input,
  };

  db.clients.unshift(client);
  return client;
}

export async function updateMockClient(clientId: string, input: Partial<Pick<Client, "name" | "email" | "age">>) {
  const db = await getMockDb();
  const client = db.clients.find((item) => item.id === clientId);

  if (!client) return null;

  Object.assign(client, input);
  return client;
}

export async function deleteMockClient(clientId: string) {
  const db = await getMockDb();
  db.clients = db.clients.filter((item) => item.id !== clientId);
  db.responses = db.responses.filter((item) => item.client_id !== clientId);
  db.riskProfiles = db.riskProfiles.filter((item) => item.client_id !== clientId);

  const portfolioIds = db.portfolios
    .filter((portfolio) => portfolio.client_id === clientId)
    .map((portfolio) => portfolio.id);

  db.portfolios = db.portfolios.filter((portfolio) => portfolio.client_id !== clientId);
  db.holdings = db.holdings.filter((holding) => !portfolioIds.includes(holding.portfolio_id));
  db.riskAnalysis = db.riskAnalysis.filter((analysis) => !portfolioIds.includes(analysis.portfolio_id));
  db.alignmentResults = db.alignmentResults.filter((result) => !portfolioIds.includes(result.portfolio_id));

  return true;
}

export async function saveMockAssessment(clientId: string, answers: Array<{ questionId: string; answerValue: number }>) {
  const db = await getMockDb();

  db.responses = db.responses.filter((response) => response.client_id !== clientId);
  db.responses.push(
    ...answers.map((answer) => ({
      id: makeId("resp"),
      client_id: clientId,
      question_id: answer.questionId,
      answer_value: answer.answerValue,
    })),
  );

  const result = calculateRiskScore(
    db.questions,
    answers.map((answer) => ({
      question_id: answer.questionId,
      answer_value: answer.answerValue,
    })),
  );

  const existing = db.riskProfiles.find((profile) => profile.client_id === clientId);

  if (existing) {
    existing.risk_score = result.score;
    existing.risk_category = result.category;
  } else {
    db.riskProfiles.push({
      id: makeId("risk-profile"),
      client_id: clientId,
      risk_score: result.score,
      risk_category: result.category,
      created_at: new Date().toISOString(),
    });
  }

  const portfolio = db.portfolios.find((item) => item.client_id === clientId);
  if (portfolio) {
    const analysis = db.riskAnalysis.find((item) => item.portfolio_id === portfolio.id);
    if (analysis) {
      const alignment = calculateAlignment(result.score, analysis.risk_score);
      const existingAlignment = db.alignmentResults.find((item) => item.portfolio_id === portfolio.id);

      if (existingAlignment) {
        existingAlignment.client_risk = result.score;
        existingAlignment.portfolio_risk = analysis.risk_score;
        existingAlignment.alignment_score = alignment.alignmentScore;
        existingAlignment.recommendation = alignment.recommendation;
      }
    }
  }

  return result;
}

export async function saveMockPortfolio(
  clientId: string,
  name: string,
  items: Array<{ ticker: string; allocation_percent: number }>,
) {
  const db = await getMockDb();
  const securities = await getMockMarketData();
  const now = new Date().toISOString();

  let portfolio = db.portfolios.find((item) => item.client_id === clientId);

  if (!portfolio) {
    portfolio = {
      id: makeId("portfolio"),
      client_id: clientId,
      name,
      created_at: now,
    };
    db.portfolios.unshift(portfolio);
  } else {
    portfolio.name = name;
  }

  db.holdings = db.holdings.filter((holding) => holding.portfolio_id !== portfolio.id);
  db.holdings.push(
    ...items.map((item) => ({
      id: makeId("holding"),
      portfolio_id: portfolio!.id,
      ticker: item.ticker.toUpperCase(),
      allocation_percent: item.allocation_percent,
    })),
  );

  const portfolioHoldings = db.holdings.filter((holding) => holding.portfolio_id === portfolio.id);
  const analysisResult = calculatePortfolioRisk(portfolioHoldings, securities);
  const riskProfile = db.riskProfiles.find((profile) => profile.client_id === clientId);
  const alignment = calculateAlignment(riskProfile?.risk_score ?? 50, analysisResult.riskScore);

  const existingAnalysis = db.riskAnalysis.find((item) => item.portfolio_id === portfolio.id);
  if (existingAnalysis) {
    existingAnalysis.volatility = analysisResult.volatility;
    existingAnalysis.risk_score = analysisResult.riskScore;
    existingAnalysis.diversification_score = analysisResult.diversificationScore;
  } else {
    db.riskAnalysis.push({
      id: makeId("analysis"),
      portfolio_id: portfolio.id,
      volatility: analysisResult.volatility,
      risk_score: analysisResult.riskScore,
      diversification_score: analysisResult.diversificationScore,
    });
  }

  const existingAlignment = db.alignmentResults.find((item) => item.portfolio_id === portfolio.id);
  if (existingAlignment) {
    existingAlignment.client_risk = riskProfile?.risk_score ?? 50;
    existingAlignment.portfolio_risk = analysisResult.riskScore;
    existingAlignment.alignment_score = alignment.alignmentScore;
    existingAlignment.recommendation = alignment.recommendation;
  } else {
    db.alignmentResults.push({
      id: makeId("align"),
      portfolio_id: portfolio.id,
      client_risk: riskProfile?.risk_score ?? 50,
      portfolio_risk: analysisResult.riskScore,
      alignment_score: alignment.alignmentScore,
      recommendation: alignment.recommendation,
    });
  }

  return {
    portfolio,
    analysis: analysisResult,
    alignment,
  };
}
