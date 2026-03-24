export default function SummaryBar({ gainers, losers }) {
  const metrics = [
    { label: "WATCHLIST", value: "8 stocks", icon: "◉", color: null },
    { label: "GAINERS", value: gainers, icon: "▲", color: "#22c55e" },
    { label: "LOSERS", value: losers, icon: "▼", color: "#ef4444" },
    { label: "MARKET STATUS", value: "OPEN", icon: "●", color: "#22c55e" },
  ];
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 1,
        background: "#1e2a3a",
      }}
    >
      {metrics.map((m) => (
        <div
          key={m.label}
          style={{
            background: "#070c15",
            padding: "10px 20px",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span style={{ color: m.color || "#64748b", fontSize: 12 }}>
            {m.icon}
          </span>
          <div>
            <div style={{ fontSize: 10, color: "#475569", letterSpacing: 1.5 }}>
              {m.label}
            </div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: m.color || "#94a3b8",
                fontFamily: "monospace",
              }}
            >
              {m.value}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
