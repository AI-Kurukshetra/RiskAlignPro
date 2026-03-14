import { NextResponse } from "next/server";

import { getRebalancingPlan } from "@/services/portfolio-service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const portfolioId = searchParams.get("portfolioId");

  if (!portfolioId) {
    return NextResponse.json({ error: "portfolioId is required" }, { status: 400 });
  }

  const plan = await getRebalancingPlan(portfolioId);
  return NextResponse.json(plan);
}
