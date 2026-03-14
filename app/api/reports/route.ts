import { NextResponse } from "next/server";

import { getDashboardSnapshot } from "@/services/advisor-service";
import { buildRiskReportPdf } from "@/services/report-service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const clientId = searchParams.get("clientId");

  if (!clientId) {
    return NextResponse.json({ error: "clientId is required" }, { status: 400 });
  }

  const snapshot = await getDashboardSnapshot();
  const client = snapshot.clientDetails.find((item) => item.id === clientId);

  if (!client) {
    return NextResponse.json({ error: "Client not found" }, { status: 404 });
  }

  const pdf = await buildRiskReportPdf(client);

  return new NextResponse(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${client.name.replace(/\s+/g, "-").toLowerCase()}-risk-report.pdf"`,
    },
  });
}
