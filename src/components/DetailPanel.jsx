import MiniChart from "./MiniChart";
import Sparkline from "./Sparkline";

export default function DetailPanel({
  stock,
  allStocks,
  selectedIndex,
  onSelect,
}) {
  if (!stock) return null;
  const isUp = stock.changePct >= 0;
  const selColor = isUp ? "#22c55e" : "#ef4444";
  const stats = [
    { label: "DAY HIGH", value: `$${stock.high.toFixed(2)}`, color: "#22c55e" },
    { label: "DAY LOW", value: `$${stock.low.toFixed(2)}`, color: "#ef4444" },
    {
      label: "VOLUME",
      value: `${(stock.volume / 1e6).toFixed(1)}M`,
      color: "#60a5fa",
    },
    {
      label: "BASE PRICE",
      value: `$${stock.basePrice.toFixed(2)}`,
      color: "#94a3b8",
    },
    {
      label: "VOLATILITY",
      value: `${stock.volatility.toFixed(1)}σ`,
      color: "#f59e0b",
    },
    { label: "MKT STATUS", value: "OPEN", color: "#22c55e" },
  ];
  return (
    <div
      style={{
        flex: 1,
        overflowY: "auto",
        padding: 20,
        background: "#07101f",
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 4,
            }}
          >
            <span
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: "#f8fafc",
                fontFamily: "'IBM Plex Sans', sans-serif",
                letterSpacing: -0.5,
              }}
            >
              {stock.ticker}
            </span>
            <span
              style={{
                fontSize: 11,
                padding: "3px 10px",
                background: "#1e2a3a",
                color: "#94a3b8",
                borderRadius: 4,
                letterSpacing: 1,
              }}
            >
              {stock.sector.toUpperCase()}
            </span>
          </div>
          <div style={{ fontSize: 13, color: "#64748b" }}>{stock.name}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div
            style={{
              fontSize: 36,
              fontWeight: 700,
              color: "#f8fafc",
              fontFamily: "monospace",
              letterSpacing: -1,
            }}
          >
            ${stock.price.toFixed(2)}
          </div>
          <span
            style={{
              fontSize: 16,
              color: selColor,
              fontWeight: 600,
              fontFamily: "monospace",
            }}
          >
            {isUp ? "▲" : "▼"} {Math.abs(stock.change).toFixed(2)} (
            {isUp ? "+" : ""}
            {stock.changePct.toFixed(2)}%)
          </span>
        </div>
      </div>

      <div className="detail-card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 12,
          }}
        >
          <span style={{ fontSize: 10, color: "#475569", letterSpacing: 1.5 }}>
            60-TICK PRICE ACTION
          </span>
          <span style={{ fontSize: 10, color: selColor, letterSpacing: 1 }}>
            LIVE ●
          </span>
        </div>
        <div style={{ height: 110 }}>
          <MiniChart data={stock.history} color={selColor} />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 8,
          }}
        >
          <span
            style={{ fontSize: 10, color: "#334155", fontFamily: "monospace" }}
          >
            60 ticks ago
          </span>
          <span
            style={{ fontSize: 10, color: "#334155", fontFamily: "monospace" }}
          >
            NOW
          </span>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 8,
        }}
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="detail-card"
            style={{ padding: "12px 14px" }}
          >
            <div
              style={{
                fontSize: 9,
                color: "#334155",
                letterSpacing: 1.5,
                marginBottom: 4,
              }}
            >
              {stat.label}
            </div>
            <div
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: stat.color,
                fontFamily: "monospace",
              }}
            >
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      <div className="detail-card">
        <div
          style={{
            fontSize: 10,
            color: "#475569",
            letterSpacing: 1.5,
            marginBottom: 14,
          }}
        >
          MARKET OVERVIEW
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {allStocks.map((s, i) => (
            <div
              key={s.ticker}
              onClick={() => onSelect(i)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                cursor: "pointer",
                padding: "6px 8px",
                borderRadius: 6,
                transition: "background 0.15s",
                background: i === selectedIndex ? "#111827" : "transparent",
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: "#94a3b8",
                  width: 44,
                  flexShrink: 0,
                }}
              >
                {s.ticker}
              </span>
              <div style={{ flex: 1 }}>
                <Sparkline
                  data={s.history.slice(-30)}
                  color={s.changePct >= 0 ? "#22c55e" : "#ef4444"}
                  height={30}
                  width={120}
                />
              </div>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: s.changePct >= 0 ? "#22c55e" : "#ef4444",
                  fontFamily: "monospace",
                  width: 56,
                  textAlign: "right",
                  flexShrink: 0,
                }}
              >
                {s.changePct >= 0 ? "+" : ""}
                {s.changePct.toFixed(2)}%
              </span>
              <span
                style={{
                  fontSize: 12,
                  color: "#475569",
                  fontFamily: "monospace",
                  width: 64,
                  textAlign: "right",
                  flexShrink: 0,
                }}
              >
                ${s.price.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          textAlign: "center",
          padding: "8px 0 4px",
          fontSize: 10,
          color: "#1e293b",
          letterSpacing: 1.5,
        }}
      >
        NEXUS MARKETS TERMINAL · SIMULATED DATA · NOT FINANCIAL ADVICE
      </div>
    </div>
  );
}
