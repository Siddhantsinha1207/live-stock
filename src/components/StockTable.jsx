import { useState } from "react";
import StockRow from "./StockRow";
import { SECTOR_COLORS } from "../logic/constants/stocks";

export default function StockTable({ stocks, selectedIndex, onSelect }) {
  const [tab, setTab] = useState("watchlist");
  return (
    <div
      style={{
        width: 420,
        flexShrink: 0,
        borderRight: "1px solid #1e2a3a",
        overflowY: "auto",
        background: "#070c15",
      }}
    >
      <div
        style={{
          padding: "12px 16px",
          borderBottom: "1px solid #1e2a3a",
          display: "flex",
          gap: 0,
        }}
      >
        {["watchlist", "sectors"].map((t) => (
          <button
            key={t}
            className="tab-btn"
            onClick={() => setTab(t)}
            style={{
              color: tab === t ? "#60a5fa" : "#475569",
              borderBottom:
                tab === t ? "2px solid #60a5fa" : "2px solid transparent",
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "watchlist" && (
        <div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 90px 90px",
              padding: "8px 16px",
              borderBottom: "1px solid #1e2a3a",
            }}
          >
            <span
              style={{ fontSize: 10, color: "#334155", letterSpacing: 1.5 }}
            >
              SYMBOL
            </span>
            <span
              style={{
                fontSize: 10,
                color: "#334155",
                letterSpacing: 1.5,
                textAlign: "right",
              }}
            >
              PRICE
            </span>
            <span
              style={{
                fontSize: 10,
                color: "#334155",
                letterSpacing: 1.5,
                textAlign: "right",
              }}
            >
              CHANGE
            </span>
          </div>
          {stocks.map((s, i) => (
            <StockRow
              key={s.ticker}
              stock={s}
              isSelected={i === selectedIndex}
              onClick={() => onSelect(i)}
            />
          ))}
        </div>
      )}

      {tab === "sectors" && (
        <div
          style={{
            padding: 16,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          {Object.entries(SECTOR_COLORS).map(([sector, color]) => {
            const sectorStocks = stocks.filter((s) => s.sector === sector);
            if (!sectorStocks.length) return null;
            const avgChg =
              sectorStocks.reduce((a, s) => a + s.changePct, 0) /
              sectorStocks.length;
            return (
              <div
                key={sector}
                style={{
                  background: "#0d1424",
                  borderRadius: 8,
                  padding: "12px 14px",
                  border: "1px solid #1e2a3a",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 6,
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: color,
                      }}
                    />
                    <span
                      style={{
                        fontSize: 11,
                        color: "#94a3b8",
                        letterSpacing: 1,
                      }}
                    >
                      {sector.toUpperCase()}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: avgChg >= 0 ? "#22c55e" : "#ef4444",
                      fontFamily: "monospace",
                    }}
                  >
                    {avgChg >= 0 ? "+" : ""}
                    {avgChg.toFixed(2)}%
                  </span>
                </div>
                <div
                  style={{ height: 3, background: "#1e2a3a", borderRadius: 2 }}
                >
                  <div
                    style={{
                      height: "100%",
                      borderRadius: 2,
                      background: avgChg >= 0 ? "#22c55e" : "#ef4444",
                      width: `${Math.min(Math.abs(avgChg) * 20, 100)}%`,
                      transition: "width 0.5s",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
