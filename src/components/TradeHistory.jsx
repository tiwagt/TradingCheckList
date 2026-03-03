import { theme } from "../styles/theme";

export function TradeHistory({ trades, onDelete }) {
  if (trades.length === 0) {
    return null;
  }

  return (
    <div
      style={{
        margin: `${theme.spacing.xxl}px 0 ${theme.spacing.md}px`,
        padding: theme.spacing.xl,
        background: theme.colors.surface,
        border: `1px solid ${theme.colors.border}`,
      }}
    >
      <div style={{ fontSize: 10, letterSpacing: 4, color: theme.colors.textMuted, marginBottom: theme.spacing.md }}>
        SAVED TRADES ({trades.length})
      </div>

      <div style={{ maxHeight: 300, overflowY: "auto" }}>
        {trades.map((trade) => (
          <div
            key={trade.id}
            style={{
              padding: theme.spacing.md,
              marginBottom: theme.spacing.md,
              background: theme.colors.surfaceAlt,
              border: `1px solid ${theme.colors.border}`,
              borderRadius: 4,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: theme.spacing.md,
            }}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", gap: theme.spacing.md, marginBottom: theme.spacing.xs }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: theme.colors.textPrimary }}>
                  {trade.pair || "N/A"}
                </span>
                <span style={{ fontSize: 10, color: theme.colors.textMuted }}>
                  {new Date(trade.date).toLocaleDateString()}
                </span>
              </div>
              {trade.biases && (
                <div style={{ display: "flex", gap: theme.spacing.md, fontSize: 10, color: theme.colors.textTertiary, flexWrap: "wrap" }}>
                  {Object.entries(trade.biases).map(([tf, bias]) => (
                    <span key={tf}>
                      {tf.slice(0, 1)}: <strong style={{ color: "#3b7ef0" }}>{bias}</strong>
                    </span>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={() => onDelete(trade.id)}
              style={{
                background: "transparent",
                border: `1px solid #F8717160`,
                color: "#F87171",
                padding: "4px 8px",
                fontSize: 10,
                fontFamily: theme.fonts.family,
                cursor: "pointer",
                transition: "all 0.2s",
                flexShrink: 0,
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = "#F87171";
                e.target.style.background = "#F8717115";
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = "#F8717160";
                e.target.style.background = "transparent";
              }}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
