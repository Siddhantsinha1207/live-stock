export const STOCKS = [
  { ticker: "AAPL", name: "Apple Inc.", sector: "Technology", basePrice: 189.5, volatility: 0.8 },
  { ticker: "NVDA", name: "NVIDIA Corp.", sector: "Semiconductors", basePrice: 875.4, volatility: 2.1 },
  { ticker: "MSFT", name: "Microsoft Corp.", sector: "Technology", basePrice: 415.2, volatility: 0.9 },
  { ticker: "GOOGL", name: "Alphabet Inc.", sector: "Technology", basePrice: 172.8, volatility: 1.1 },
  { ticker: "TSLA", name: "Tesla Inc.", sector: "Automotive", basePrice: 248.7, volatility: 3.2 },
  { ticker: "AMZN", name: "Amazon.com", sector: "E-Commerce", basePrice: 198.3, volatility: 1.4 },
  { ticker: "META", name: "Meta Platforms", sector: "Social Media", basePrice: 512.6, volatility: 1.6 },
  { ticker: "JPM", name: "JPMorgan Chase", sector: "Finance", basePrice: 198.1, volatility: 0.7 },
];

export const SECTOR_COLORS = {
  Technology: "#4f8ef7",
  Semiconductors: "#a78bfa",
  Automotive: "#f59e0b",
  "E-Commerce": "#34d399",
  "Social Media": "#f472b6",
  Finance: "#60a5fa",
};

export const INITIAL_INDICES = [
  { name: "S&P 500", value: 5218.19, change: 0.23 },
  { name: "NASDAQ", value: 16399.52, change: 0.41 },
  { name: "DOW JONES", value: 39069.53, change: 0.12 },
  { name: "VIX", value: 13.42, change: -1.2 },
  { name: "10Y YIELD", value: 4.312, change: 0.03 },
];