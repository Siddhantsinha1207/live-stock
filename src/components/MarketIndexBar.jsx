export default function MarketIndexBar({ indices }) {
  return (
    <div
      style={{
        display: "flex",
        gap: 0,
        overflowX: "auto",
        borderBottom: "1px solid #1e2a3a",
        background: "#0a0f1a",
      }}
    >
      {indices.map((idx) => (
        <div
          key={idx.name}
          style={{
            padding: "8px 20px",
            borderRight: "1px solid #1e2a3a",
            whiteSpace: "nowrap",
            display: "flex",
            alignItems: "center",
            gap: 10,
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontSize: 11,
              color: "#64748b",
              fontFamily: "monospace",
              letterSpacing: 1,
            }}
          >
            {idx.name}
          </span>
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "#e2e8f0",
              fontFamily: "monospace",
            }}
          >
            {idx.value.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
          <span
            style={{
              fontSize: 11,
              color: idx.change >= 0 ? "#22c55e" : "#ef4444",
              fontFamily: "monospace",
            }}
          >
            {idx.change >= 0 ? "▲" : "▼"} {Math.abs(idx.change).toFixed(2)}%
          </span>
        </div>
      ))}
      <div
        style={{
          padding: "8px 16px",
          display: "flex",
          alignItems: "center",
          gap: 6,
          marginLeft: "auto",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: "#22c55e",
            display: "inline-block",
            animation: "pulse 1.4s ease-in-out infinite",
          }}
        />
        <span
          style={{
            fontSize: 10,
            color: "#22c55e",
            fontFamily: "monospace",
            letterSpacing: 1,
          }}
        >
          LIVE
        </span>
      </div>
    </div>
  );
}
