import { NextResponse } from "next/server";

import { listPortfolios, savePortfolio } from "@/services/portfolio-service";

export async function GET() {
  const portfolios = await listPortfolios();
  return NextResponse.json(portfolios);
}

export async function POST(request: Request) {
  const body = await request.json();
  const result = await savePortfolio(body);

  return NextResponse.json(result);
}
