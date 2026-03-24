import { SECTOR_COLORS } from "../logic/constants/stocks";

export default function StockRow({ stock, isSelected, onClick }) {
  const { ticker, sector, price, changePct } = stock;
  const isUp = changePct >= 0;
  return (
    <div
      className="stock-row"
      onClick={onClick}
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 90px 90px",
        padding: "11px 16px",
        borderBottom: "1px solid #0d1424",
        background: isSelected ? "#0d1828" : "transparent",
        borderLeft: isSelected ? "2px solid #3b82f6" : "2px solid transparent",
        alignItems: "center",
        cursor: "pointer",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 3,
            height: 28,
            borderRadius: 2,
            background: SECTOR_COLORS[sector] || "#64748b",
            opacity: 0.8,
          }}
        />
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#f1f5f9" }}>
            {ticker}
          </div>
          <div
            className="hide-mobile"
            style={{ fontSize: 10, color: "#475569" }}
          >
            {sector}
          </div>
        </div>
      </div>
      <div
        style={{
          textAlign: "right",
          fontSize: 13,
          fontWeight: 500,
          color: "#e2e8f0",
          fontFamily: "monospace",
        }}
      >
        ${price.toFixed(2)}
      </div>
      <div style={{ textAlign: "right" }}>
        <div
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: isUp ? "#22c55e" : "#ef4444",
            fontFamily: "monospace",
          }}
        >
          {isUp ? "+" : ""}
          {changePct.toFixed(2)}%
        </div>
      </div>
    </div>
  );
}
