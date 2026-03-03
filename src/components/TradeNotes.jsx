import { theme } from "../styles/theme";

export function TradeNotes({ value, onChange }) {
  return (
    <div style={{ border: `1px solid ${theme.colors.border}`, background: theme.colors.surface }}>
      <div
        style={{
          padding: `${theme.spacing.md}px ${theme.spacing.md + 4}px`,
          borderBottom: `1px solid ${theme.colors.borderLight}`,
          fontSize: 10,
          letterSpacing: 4,
          color: theme.colors.textMuted,
        }}
      >
        TRADE NOTES & NARRATIVE
      </div>
      <textarea
        value={value}
        onChange={onChange}
        placeholder={
          "Write your trade story here...\n\nE.g. Weekly is bullish targeting buy-side liquidity at 1.0950. Daily confirmed with bullish BOS, there is a clean OB at 1.0820. H4 tapped the zone and printed a CHoCH. H1 BOS confirmed..."
        }
        style={{
          width: "100%",
          minHeight: 120,
          background: "transparent",
          border: "none",
          color: theme.colors.textMuted,
          fontFamily: theme.fonts.family,
          fontSize: 12,
          padding: `${theme.spacing.md + 2}px ${theme.spacing.md + 4}px`,
          resize: "vertical",
          outline: "none",
          lineHeight: 1.8,
          boxSizing: "border-box",
        }}
      />
    </div>
  );
}
