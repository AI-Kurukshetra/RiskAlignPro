import { getMockDb, saveMockAssessment } from "@/lib/mock-db";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";
import type { AssessmentPayload, Question, Questionnaire, RiskProfile } from "@/types/domain";
import { calculateRiskScore } from "@/utils/risk";

export async function getQuestionnaire() {
  if (!isSupabaseConfigured()) {
    const db = await getMockDb();
    return {
      questionnaire: db.questionnaires[0],
      questions: db.questions,
    };
  }

  const supabase = createSupabaseServerClient();
  const [{ data: questionnaire }, { data: questions }] = await Promise.all([
    supabase.from("questionnaires").select("*").order("created_at", { ascending: true }).limit(1).single(),
    supabase.from("questions").select("*").order("id", { ascending: true }),
  ]);

  return {
    questionnaire: (questionnaire ?? {
      id: "questionnaire-core",
      title: "Core Investor Risk Alignment Survey",
      created_at: new Date().toISOString(),
    }) as Questionnaire,
    questions: ((questions ?? []) as Omit<Question, "options">[]).map((question) => ({
      ...question,
      options: [
        { label: "Strongly disagree", value: 1 },
        { label: "Disagree", value: 2 },
        { label: "Neutral", value: 3 },
        { label: "Agree", value: 4 },
        { label: "Strongly agree", value: 5 },
      ],
    })),
  };
}

export async function saveAssessment(payload: AssessmentPayload) {
  if (!isSupabaseConfigured()) {
    return saveMockAssessment(payload.clientId, payload.answers);
  }

  const supabase = createSupabaseAdminClient();
  const { questions } = await getQuestionnaire();

  await supabase.from("responses").delete().eq("client_id", payload.clientId);
  await supabase.from("responses").insert(
    payload.answers.map((answer) => ({
      client_id: payload.clientId,
      question_id: answer.questionId,
      answer_value: answer.answerValue,
    })),
  );

  const risk = calculateRiskScore(
    questions,
    payload.answers.map((answer) => ({
      question_id: answer.questionId,
      answer_value: answer.answerValue,
    })),
  );

  const existing = await supabase
    .from("risk_profiles")
    .select("*")
    .eq("client_id", payload.clientId)
    .maybeSingle();

  if (existing.data) {
    await supabase
      .from("risk_profiles")
      .update({
        risk_score: risk.score,
        risk_category: risk.category,
      })
      .eq("client_id", payload.clientId);
  } else {
    await supabase.from("risk_profiles").insert({
      client_id: payload.clientId,
      risk_score: risk.score,
      risk_category: risk.category,
    });
  }

  return risk as { score: number; category: RiskProfile["risk_category"] };
}
