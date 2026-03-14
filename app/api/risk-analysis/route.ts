import { NextResponse } from "next/server";

import { listPortfolios } from "@/services/portfolio-service";

export async function GET() {
  const portfolios = await listPortfolios();
  const analysis = portfolios.map((portfolio) => ({
    portfolioId: portfolio.id,
    portfolioName: portfolio.name,
    riskAnalysis: portfolio.riskAnalysis,
    alignment: portfolio.alignment,
  }));

  return NextResponse.json(analysis);
}
