export type RiskCategory = "Conservative" | "Moderate" | "Growth" | "Aggressive";

export type AdvisorUser = {
  id: string;
  email: string;
  created_at: string;
};

export type Client = {
  id: string;
  advisor_id: string;
  name: string;
  email: string;
  age: number;
  created_at: string;
};

export type Questionnaire = {
  id: string;
  title: string;
  created_at: string;
};

export type Question = {
  id: string;
  questionnaire_id: string;
  question_text: string;
  weight: number;
  options: AnswerOption[];
};

export type AnswerOption = {
  label: string;
  value: number;
};

export type ResponseRecord = {
  id: string;
  client_id: string;
  question_id: string;
  answer_value: number;
};

export type RiskProfile = {
  id: string;
  client_id: string;
  risk_score: number;
  risk_category: RiskCategory;
  created_at: string;
};

export type Portfolio = {
  id: string;
  client_id: string;
  name: string;
  created_at: string;
};

export type Holding = {
  id: string;
  portfolio_id: string;
  ticker: string;
  allocation_percent: number;
};

export type RiskAnalysis = {
  id: string;
  portfolio_id: string;
  volatility: number;
  risk_score: number;
  diversification_score: number;
};

export type AlignmentResult = {
  id: string;
  portfolio_id: string;
  client_risk: number;
  portfolio_risk: number;
  alignment_score: number;
  recommendation: string;
};

export type ClientDetail = Client & {
  riskProfile?: RiskProfile;
  portfolio?: Portfolio;
  holdings: Holding[];
  riskAnalysis?: RiskAnalysis;
  alignmentResult?: AlignmentResult;
};

export type AssessmentPayload = {
  clientId: string;
  answers: Array<{
    questionId: string;
    answerValue: number;
  }>;
};

export type PortfolioPayload = {
  clientId: string;
  name: string;
  holdings: Array<{
    ticker: string;
    allocation_percent: number;
  }>;
};

export type DashboardStats = {
  totalClients: number;
  recentAssessments: number;
  averageAlignment: number;
  averageRiskScore: number;
};

export type DashboardSnapshot = {
  advisor: AdvisorUser;
  stats: DashboardStats;
  clients: Client[];
  clientDetails: ClientDetail[];
  questionnaire: Questionnaire;
  questions: Question[];
  riskDistribution: Array<{
    category: RiskCategory;
    count: number;
  }>;
};

export type MarketSecurity = {
  ticker: string;
  name: string;
  assetClass: string;
  sector: string;
  beta: number;
  expectedReturn: number;
  volatility: number;
};
