import { theme, headerStyles, inputStyles, buttonStyles } from "../styles/theme";
import { SaveTradeButton } from "./SaveTradeButton";
import { ExportButton } from "./ExportButton";

export function Header({
  pair,
  setPair,
  date,
  setDate,
  overallPct,
  totalDone,
  totalItems,
  onReset,
  onSaveTrade,
  onExportJSON,
  onExportCSV,
  tradeCount,
}) {
  return (
    <div style={headerStyles.container}>
      <div style={headerStyles.contentWrapper}>
        {/* Title Section */}
        <div style={headerStyles.topRow}>
          <div>
            <div style={headerStyles.label}>PRE-TRADE PROTOCOL</div>
            <h1 style={headerStyles.title}>Top Down Analysis</h1>
            <div style={headerStyles.subtitle}>CHECKLIST v1.0 — FOREX & INDICES</div>
          </div>

          {/* Overall Progress */}
          <div style={{ textAlign: "right" }}>
            <div
              style={{
                fontSize: 36,
                fontWeight: 900,
                color: overallPct === 100 ? "#34D399" : "#fff",
                lineHeight: 1,
              }}
            >
              {overallPct}
              <span style={{ fontSize: 16, color: theme.colors.textMuted }}>%</span>
            </div>
            <div style={{ fontSize: 11, color: theme.colors.textMuted, letterSpacing: 2 }}>
              {totalDone}/{totalItems} CHECKS
            </div>
            <div
              style={{
                marginTop: theme.spacing.xs + 2,
                height: 4,
                width: 120,
                background: theme.colors.border,
                borderRadius: 2,
                overflow: "hidden",
                marginLeft: "auto",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${overallPct}%`,
                  background: overallPct === 100 ? "#34D399" : "linear-gradient(90deg, #C9A84C, #FB923C)",
                  borderRadius: 2,
                  transition: "width 0.4s ease",
                }}
              />
            </div>
          </div>
        </div>

        {/* Trade Info Row */}
        <div style={headerStyles.infoRow}>
          <input
            value={pair}
            onChange={(e) => setPair(e.target.value.toUpperCase())}
            placeholder="PAIR / INSTRUMENT"
            style={{
              ...inputStyles.base,
              width: 180,
            }}
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{
              ...inputStyles.base,
              ...inputStyles.date,
            }}
          />
          <SaveTradeButton onClick={onSaveTrade} disabled={overallPct < 100} />
          <ExportButton onExportJSON={onExportJSON} onExportCSV={onExportCSV} tradeCount={tradeCount} />
          <button
            onClick={onReset}
            style={{
              ...buttonStyles.base,
              ...buttonStyles.resetButton,
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = "#F87171";
              e.target.style.color = "#F87171";
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = theme.colors.borderAlt;
              e.target.style.color = theme.colors.textMuted;
            }}
          >
            ↺ RESET
          </button>
        </div>
      </div>
    </div>
  );
}
