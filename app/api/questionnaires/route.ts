import { NextResponse } from "next/server";

import { getQuestionnaire } from "@/services/questionnaire-service";

export async function GET() {
  const data = await getQuestionnaire();
  return NextResponse.json(data);
}
