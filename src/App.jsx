import { useState } from "react";
import { useStockData } from "./hooks/useStockData";
import Header from "./components/Header";
import MarketIndexBar from "./components/MarketIndexBar";
import SummaryBar from "./components/SummaryBar";
import StockTable from "./components/StockTable";
import DetailPanel from "./components/DetailPanel";

export default function App() {
  const { stocks, indices, time, gainers, losers } = useStockData();
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <div
      style={{
        background: "#070c15",
        minHeight: "100vh",
        color: "#e2e8f0",
        fontFamily: "'IBM Plex Mono', 'Fira Code', 'Courier New', monospace",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @keyframes fadeIn { from{opacity:0;transform:translateY(4px)} to{opacity:1;transform:translateY(0)} }
        .stock-row { transition: background 0.15s; cursor: pointer; }
        .stock-row:hover { background: #111827 !important; }
        .tab-btn { background: none; border: none; cursor: pointer; padding: 8px 16px; font-family: inherit; font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; transition: all 0.2s; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: #0a0f1a; }
        ::-webkit-scrollbar-thumb { background: #1e2a3a; border-radius: 2px; }
        .detail-card { background: #0d1424; border: 1px solid #1e2a3a; border-radius: 8px; padding: 16px; }
        @media (max-width: 768px) {
          .main-grid { flex-direction: column !important; }
          .hide-mobile { display: none !important; }
        }
      `}</style>

      <Header time={time} />
      <MarketIndexBar indices={indices} />
      <SummaryBar gainers={gainers} losers={losers} />

      <div
        className="main-grid"
        style={{
          display: "flex",
          height: "calc(100vh - 168px)",
          overflow: "hidden",
        }}
      >
        <StockTable
          stocks={stocks}
          selectedIndex={selectedIndex}
          onSelect={setSelectedIndex}
        />
        <DetailPanel
          stock={stocks[selectedIndex]}
          allStocks={stocks}
          selectedIndex={selectedIndex}
          onSelect={setSelectedIndex}
        />
      </div>
    </div>
  );
}
