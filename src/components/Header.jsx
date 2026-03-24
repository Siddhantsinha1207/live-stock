export default function Header({ time }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 24px",
        borderBottom: "1px solid #1e2a3a",
        background: "#070c15",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            width: 32,
            height: 32,
            background: "linear-gradient(135deg, #3b82f6, #6366f1)",
            borderRadius: 6,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span style={{ fontSize: 16 }}>📈</span>
        </div>
        <div>
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "#f1f5f9",
              fontFamily: "'IBM Plex Sans', sans-serif",
              letterSpacing: 0.5,
            }}
          >
            NEXUS MARKETS
          </div>
          <div style={{ fontSize: 10, color: "#334155", letterSpacing: 2 }}>
            REAL-TIME TERMINAL
          </div>
        </div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div
          style={{ fontSize: 13, color: "#94a3b8", fontFamily: "monospace" }}
        >
          {time.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
          })}
        </div>
        <div
          style={{
            fontSize: 18,
            fontWeight: 600,
            color: "#e2e8f0",
            fontFamily: "monospace",
            letterSpacing: 2,
          }}
        >
          {time.toLocaleTimeString("en-US", { hour12: false })}
        </div>
      </div>
    </div>
  );
}
