import type { Holding, MarketSecurity } from "@/types/domain";

export function calculatePortfolioRisk(
  holdings: Holding[],
  securities: MarketSecurity[],
) {
  if (!holdings.length) {
    return {
      volatility: 0,
      diversificationScore: 0,
      riskScore: 0,
    };
  }

  const normalizedHoldings = holdings.map((holding) => ({
    ...holding,
    allocation: holding.allocation_percent / 100,
  }));

  const weightedVolatility = normalizedHoldings.reduce((sum, holding) => {
    const security = securities.find((item) => item.ticker === holding.ticker);
    return sum + holding.allocation * (security?.volatility ?? 18);
  }, 0);

  const weightedBeta = normalizedHoldings.reduce((sum, holding) => {
    const security = securities.find((item) => item.ticker === holding.ticker);
    return sum + holding.allocation * (security?.beta ?? 1);
  }, 0);

  const concentration = normalizedHoldings.reduce(
    (sum, holding) => sum + holding.allocation ** 2,
    0,
  );

  const diversificationScore = Math.max(
    0,
    Math.min(100, Math.round((1 - concentration) * 125)),
  );

  const volatility = Number(weightedVolatility.toFixed(1));
  const riskScore = Math.max(
    1,
    Math.min(
      100,
      Math.round(weightedVolatility * 1.8 + weightedBeta * 12 + (100 - diversificationScore) * 0.18),
    ),
  );

  return {
    volatility,
    diversificationScore,
    riskScore,
  };
}
