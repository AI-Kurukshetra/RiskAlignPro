import type { AnswerOption } from "@/types/domain";

export const DEMO_ADVISOR_ID = "advisor-demo-1";
export const DEMO_ADVISOR_EMAIL = "advisor@riskalign.pro";

export const DEFAULT_ANSWER_OPTIONS: AnswerOption[] = [
  { label: "Strongly disagree", value: 1 },
  { label: "Disagree", value: 2 },
  { label: "Neutral", value: 3 },
  { label: "Agree", value: 4 },
  { label: "Strongly agree", value: 5 },
];
