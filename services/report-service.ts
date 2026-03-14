import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

import type { ClientDetail } from "@/types/domain";

export async function buildRiskReportPdf(client: ClientDetail) {
  const pdf = await PDFDocument.create();
  const page = pdf.addPage([595, 842]);
  const { width, height } = page.getSize();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);

  page.drawRectangle({
    x: 0,
    y: height - 120,
    width,
    height: 120,
    color: rgb(0.93, 0.94, 1),
  });

  page.drawText("RiskAlign Pro Report", {
    x: 48,
    y: height - 70,
    size: 24,
    font: bold,
    color: rgb(0.1, 0.12, 0.26),
  });

  page.drawText(`Client: ${client.name}`, {
    x: 48,
    y: height - 108,
    size: 12,
    font,
    color: rgb(0.2, 0.24, 0.35),
  });

  const lines = [
    `Risk number: ${client.riskProfile?.risk_score ?? "N/A"} / 100`,
    `Risk category: ${client.riskProfile?.risk_category ?? "Not assessed"}`,
    `Portfolio risk: ${client.riskAnalysis?.risk_score ?? "N/A"} / 100`,
    `Portfolio volatility: ${client.riskAnalysis?.volatility ?? "N/A"}%`,
    `Diversification score: ${client.riskAnalysis?.diversification_score ?? "N/A"} / 100`,
    `Alignment score: ${client.alignmentResult?.alignment_score ?? "N/A"} / 100`,
    `Recommendation: ${client.alignmentResult?.recommendation ?? "Complete the portfolio analysis to generate guidance."}`,
  ];

  let cursorY = height - 170;

  for (const line of lines) {
    page.drawText(line, {
      x: 48,
      y: cursorY,
      size: 12,
      font,
      color: rgb(0.16, 0.2, 0.29),
      maxWidth: width - 96,
    });

    cursorY -= 34;
  }

  page.drawText("Current Holdings", {
    x: 48,
    y: cursorY - 8,
    size: 14,
    font: bold,
    color: rgb(0.1, 0.12, 0.26),
  });

  cursorY -= 40;

  client.holdings.forEach((holding) => {
    page.drawText(
      `${holding.ticker}: ${holding.allocation_percent}%`,
      {
        x: 56,
        y: cursorY,
        size: 11,
        font,
        color: rgb(0.16, 0.2, 0.29),
      },
    );
    cursorY -= 22;
  });

  return pdf.save();
}
