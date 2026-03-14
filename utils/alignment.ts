export function calculateAlignment(clientRisk: number, portfolioRisk: number) {
  const drift = portfolioRisk - clientRisk;
  const alignmentScore = Math.max(0, Math.min(100, Math.round(100 - Math.abs(drift) * 1.6)));

  let recommendation = "Portfolio risk is aligned with the client's tolerance.";

  if (drift >= 15) {
    recommendation =
      "Over risk alert: reduce concentration in high-volatility assets and shift toward core diversified positions.";
  } else if (drift >= 7) {
    recommendation =
      "Portfolio is slightly over risk. Trim the most volatile sleeve or add stabilizing income exposure.";
  } else if (drift <= -15) {
    recommendation =
      "Under risk alert: the client capacity allows more growth exposure. Consider adding equities or alternatives selectively.";
  } else if (drift <= -7) {
    recommendation =
      "Portfolio is slightly under risk. Increase growth allocation gradually to improve return potential.";
  }

  return {
    alignmentScore,
    recommendation,
    drift,
  };
}
