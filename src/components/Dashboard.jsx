import { theme } from "../styles/theme";

export function Dashboard({ trades }) {
  if (!trades || trades.length === 0) {
    return null;
  }

  const total = trades.length;

  // Count trades per pair
  const byPair = trades.reduce((acc, t) => {
    const p = t.pair || "N/A";
    acc[p] = (acc[p] || 0) + 1;
    return acc;
  }, {});

  // Bias distribution
  const biasCounts = {};
  trades.forEach((t) => {
    if (t.biases) {
      Object.entries(t.biases).forEach(([tf, b]) => {
        const key = `${tf}:${b}`;
        biasCounts[key] = (biasCounts[key] || 0) + 1;
      });
    }
  });

  // simple weekly frequency
  const byWeekday = trades.reduce((acc, t) => {
    const d = new Date(t.date);
    const w = d.toLocaleDateString(undefined, { weekday: "short" });
    acc[w] = (acc[w] || 0) + 1;
    return acc;
  }, {});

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
        DASHBOARD
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: theme.spacing.lg }}>
        <div style={{ flex: 1, minWidth: 120 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: theme.colors.textPrimary }}>Total Trades</div>
          <div style={{ fontSize: 24, fontWeight: 900, color: "#3b7ef0" }}>{total}</div>
        </div>
        <div style={{ flex: 1, minWidth: 120 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: theme.colors.textPrimary }}>By Pair</div>
          {Object.entries(byPair).map(([p, cnt]) => (
            <div key={p} style={{ fontSize: 12, color: theme.colors.textSecondary }}>
              {p}: {cnt}
            </div>
          ))}
        </div>
        <div style={{ flex: 1, minWidth: 120 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: theme.colors.textPrimary }}>By Weekday</div>
          {Object.entries(byWeekday).map(([w, cnt]) => (
            <div key={w} style={{ fontSize: 12, color: theme.colors.textSecondary }}>
              {w}: {cnt}
            </div>
          ))}
        </div>
      </div>

      {/* Bias table */}
      <div style={{ marginTop: theme.spacing.xl }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: theme.colors.textPrimary, marginBottom: theme.spacing.md }}>Bias Distribution</div>
        {Object.entries(biasCounts).map(([k, cnt]) => (
          <div key={k} style={{ fontSize: 11, color: theme.colors.textSecondary }}>
            {k} ({cnt})
          </div>
        ))}
      </div>
    </div>
  );
}
