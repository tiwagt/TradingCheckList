import { theme } from "../styles/theme";
import { checklistData } from "../data/checklistData";

export function ConfluenceScore({ overallPct, getProgress, biases }) {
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
        CONFLUENCE SUMMARY
      </div>

      {/* Confluence Cards */}
      <div style={{ display: "flex", gap: theme.spacing.md, flexWrap: "wrap", marginBottom: theme.spacing.md }}>
        {checklistData.slice(0, 5).map((s) => {
          const { pct } = getProgress(s.items);
          return (
            <div
              key={s.tf}
              style={{
                flex: 1,
                minWidth: 80,
                textAlign: "center",
                padding: `${theme.spacing.sm + 2}px ${theme.spacing.xs + 2}px`,
                background: pct === 100 ? s.color + "15" : theme.colors.surfaceAlt,
                border: `1px solid ${pct === 100 ? s.color + "50" : theme.colors.border}`,
              }}
            >
              <div style={{ fontSize: 10, color: pct === 100 ? s.color : theme.colors.textDim, letterSpacing: 2 }}>
                {s.label}
              </div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 900,
                  color: pct === 100 ? s.color : theme.colors.textDim,
                  marginTop: theme.spacing.xs,
                }}
              >
                {pct === 100 ? "✓" : "○"}
              </div>
              {biases[s.tf] && (
                <div
                  style={{
                    fontSize: 9,
                    color: s.color,
                    letterSpacing: 1,
                    marginTop: theme.spacing.xs,
                    opacity: 0.8,
                  }}
                >
                  {biases[s.tf]}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Status Message */}
      <div
        style={{
          padding: `${theme.spacing.md}px ${theme.spacing.md + 4}px`,
          background: overallPct >= 80 ? "#34D39910" : "#F8717110",
          border: `1px solid ${overallPct >= 80 ? "#34D39940" : "#F8717140"}`,
          fontSize: 11,
          color: overallPct >= 80 ? "#34D399" : "#F87171",
          letterSpacing: 1.5,
          textAlign: "center",
        }}
      >
        {overallPct === 100
          ? "✓ ALL CHECKS PASSED — YOU MAY EXECUTE"
          : overallPct >= 75
          ? "⚡ ALMOST READY — COMPLETE REMAINING CHECKS"
          : overallPct >= 50
          ? "⚠ INCOMPLETE — DO NOT ENTER YET"
          : "✗ NOT READY — CONTINUE ANALYSIS FIRST"}
      </div>
    </div>
  );
}
