import type { Question, ResponseRecord, RiskCategory } from "@/types/domain";

export function getRiskCategory(score: number): RiskCategory {
  if (score <= 25) return "Conservative";
  if (score <= 50) return "Moderate";
  if (score <= 75) return "Growth";
  return "Aggressive";
}

export function calculateRiskScore(
  questions: Question[],
  responses: Array<Pick<ResponseRecord, "question_id" | "answer_value">>,
) {
  if (!questions.length) {
    return { score: 1, category: getRiskCategory(1) };
  }

  const totalWeight = questions.reduce((sum, question) => sum + question.weight, 0);

  const weightedAnswer = questions.reduce((sum, question) => {
    const response = responses.find(
      (item) => item.question_id === question.id,
    );

    return sum + (response?.answer_value ?? 3) * question.weight;
  }, 0);

  const normalized = weightedAnswer / (totalWeight * 5);
  const score = Math.max(1, Math.min(100, Math.round(normalized * 100)));

  return {
    score,
    category: getRiskCategory(score),
  };
}
