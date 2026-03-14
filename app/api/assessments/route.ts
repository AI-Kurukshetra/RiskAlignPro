import { NextResponse } from "next/server";

import { saveAssessment } from "@/services/questionnaire-service";

export async function POST(request: Request) {
  const body = await request.json();
  const result = await saveAssessment(body);

  return NextResponse.json(result);
}
