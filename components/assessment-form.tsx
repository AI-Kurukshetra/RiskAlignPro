"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import type { Client, Question, Questionnaire } from "@/types/domain";

export function AssessmentForm({
  questionnaire,
  questions,
  clients,
}: {
  questionnaire: Questionnaire;
  questions: Question[];
  clients: Client[];
}) {
  const router = useRouter();
  const [clientId, setClientId] = useState(clients[0]?.id ?? "");
  const [answers, setAnswers] = useState<Record<string, number>>(
    Object.fromEntries(questions.map((question) => [question.id, 3])),
  );
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ score: number; category: string } | null>(null);

  const completion = useMemo(() => {
    const answered = Object.values(answers).filter(Boolean).length;
    return Math.round((answered / Math.max(questions.length, 1)) * 100);
  }, [answers, questions.length]);

  async function submitAssessment() {
    setSubmitting(true);
    const response = await fetch("/api/assessments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clientId,
        answers: Object.entries(answers).map(([questionId, answerValue]) => ({
          questionId,
          answerValue,
        })),
      }),
    });

    const data = await response.json();
    setResult(data);
    setSubmitting(false);
    router.refresh();
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
        <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-indigo-600">Questionnaire builder</p>
            <h3 className="mt-2 text-2xl font-semibold text-slate-950">{questionnaire.title}</h3>
          </div>
          <label className="text-sm font-medium text-slate-700">
            Select client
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
        </div>

        <div className="mt-6 space-y-5">
          {questions.map((question, index) => (
            <div key={question.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Question {index + 1}</p>
                  <h4 className="mt-2 text-lg font-medium text-slate-900">{question.question_text}</h4>
                </div>
                <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                  Weight {question.weight.toFixed(1)}
                </span>
              </div>

              <div className="mt-5 grid gap-3 md:grid-cols-5">
                {question.options.map((option) => {
                  const active = answers[question.id] === option.value;
                  return (
                    <button
                      key={option.value}
                      className={`rounded-2xl border px-4 py-3 text-sm transition ${
                        active
                          ? "border-indigo-500 bg-indigo-600 text-white"
                          : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300"
                      }`}
                      onClick={() =>
                        setAnswers((current) => ({
                          ...current,
                          [question.id]: option.value,
                        }))
                      }
                      type="button"
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Form completion</p>
            <p className="text-2xl font-semibold text-slate-950">{completion}%</p>
          </div>
          <button
            className="rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
            onClick={submitAssessment}
            disabled={submitting || !clientId}
          >
            {submitting ? "Scoring..." : "Save assessment"}
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
          <p className="text-sm text-slate-500">Scoring logic</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-950">Weighted risk profile engine</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li>Answer values are normalized against the total possible weighted score.</li>
            <li>Final result is scaled to a 1-100 risk number.</li>
            <li>Risk categories are assigned from Conservative through Aggressive.</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-indigo-600 to-slate-950 p-6 text-white shadow-soft">
          <p className="text-sm text-indigo-100">Latest output</p>
          <h3 className="mt-2 text-xl font-semibold">Assessment result</h3>
          <p className="mt-6 text-5xl font-semibold">{result?.score ?? "--"}</p>
          <p className="mt-2 text-indigo-100">{result?.category ?? "Submit an assessment to generate a risk number."}</p>
        </div>
      </div>
    </div>
  );
}
