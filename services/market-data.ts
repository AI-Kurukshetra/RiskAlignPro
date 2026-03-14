import type { MarketSecurity } from "@/types/domain";

const securities: MarketSecurity[] = [
  {
    ticker: "VTI",
    name: "Vanguard Total Stock Market ETF",
    assetClass: "Equity",
    sector: "Blend",
    beta: 1.02,
    expectedReturn: 8.2,
    volatility: 17.4,
  },
  {
    ticker: "VXUS",
    name: "Vanguard Total International Stock ETF",
    assetClass: "Equity",
    sector: "International",
    beta: 1.08,
    expectedReturn: 7.9,
    volatility: 19.1,
  },
  {
    ticker: "BND",
    name: "Vanguard Total Bond Market ETF",
    assetClass: "Fixed Income",
    sector: "Core Bond",
    beta: 0.25,
    expectedReturn: 4.3,
    volatility: 6.1,
  },
  {
    ticker: "VNQ",
    name: "Vanguard Real Estate ETF",
    assetClass: "Alternative",
    sector: "Real Estate",
    beta: 0.92,
    expectedReturn: 6.8,
    volatility: 21.6,
  },
  {
    ticker: "QQQ",
    name: "Invesco QQQ Trust",
    assetClass: "Equity",
    sector: "Technology",
    beta: 1.21,
    expectedReturn: 10.1,
    volatility: 24.8,
  },
  {
    ticker: "SCHD",
    name: "Schwab US Dividend Equity ETF",
    assetClass: "Equity",
    sector: "Dividend",
    beta: 0.88,
    expectedReturn: 7.1,
    volatility: 14.7,
  },
];

export async function getMockMarketData() {
  return securities;
}

export async function getSecurityByTicker(ticker: string) {
  const security = securities.find(
    (item) => item.ticker.toUpperCase() === ticker.toUpperCase(),
  );

  return security ?? null;
}
