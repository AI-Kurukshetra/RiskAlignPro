import { AssessmentForm } from "@/components/assessment-form";
import { getDashboardSnapshot } from "@/services/advisor-service";

export default async function AssessmentPage() {
  const snapshot = await getDashboardSnapshot();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.28em] text-indigo-600">Assessment workflow</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950">Questionnaire builder and risk profile engine</h1>
      </div>

      <AssessmentForm questionnaire={snapshot.questionnaire} questions={snapshot.questions} clients={snapshot.clients} />
    </div>
  );
}
