import { useState, useEffect, useCallback } from "react";
import { STOCKS, INITIAL_INDICES } from "../logic/constants/stocks";
import { generateHistory } from "../logic/utils/generateHistory";

function initStocks() {
  return STOCKS.map((s) => ({
    ...s,
    price: s.basePrice,
    prevPrice: s.basePrice,
    change: 0,
    changePct: 0,
    volume: Math.floor(Math.random() * 50000000 + 5000000),
    high: s.basePrice * 1.01,
    low: s.basePrice * 0.99,
    history: generateHistory(s.basePrice),
  }));
}

export function useStockData() {
  const [stocks, setStocks] = useState(initStocks);
  const [indices, setIndices] = useState(INITIAL_INDICES);
  const [time, setTime] = useState(new Date());

  const updateStocks = useCallback(() => {
    setStocks((prev) =>
      prev.map((s) => {
        const delta = (Math.random() - 0.49) * s.volatility * 0.3;
        const newPrice = Math.max(s.price + delta, s.basePrice * 0.7);
        const roundedPrice = parseFloat(newPrice.toFixed(2));
        const change = roundedPrice - s.basePrice;
        const changePct = (change / s.basePrice) * 100;
        const newHistory = [...s.history.slice(1), roundedPrice];
        return {
          ...s,
          prevPrice: s.price,
          price: roundedPrice,
          change: parseFloat(change.toFixed(2)),
          changePct: parseFloat(changePct.toFixed(2)),
          high: Math.max(s.high, roundedPrice),
          low: Math.min(s.low, roundedPrice),
          volume: s.volume + Math.floor(Math.random() * 50000),
          history: newHistory,
        };
      })
    );
    setIndices((prev) =>
      prev.map((idx) => {
        const d = (Math.random() - 0.49) * 0.04;
        return {
          ...idx,
          value: parseFloat((idx.value * (1 + d / 100)).toFixed(2)),
          change: parseFloat((idx.change + d).toFixed(2)),
        };
      })
    );
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      updateStocks();
      setTime(new Date());
    }, 1200);
    return () => clearInterval(interval);
  }, [updateStocks]);

  const gainers = stocks.filter((s) => s.changePct > 0).length;
  const losers = stocks.filter((s) => s.changePct < 0).length;

  return { stocks, indices, time, gainers, losers };
}