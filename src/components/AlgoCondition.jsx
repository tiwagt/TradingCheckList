import { theme } from "../styles/theme";

const ALGO_COLOR = "#EC4899";

export function AlgoCondition({ condition, isChecked, onToggle, activeTooltip, setActiveTooltip }) {
  return (
    <div style={{ position: "relative", marginBottom: theme.spacing.md }}>
      <div
        onClick={() => onToggle(condition.id)}
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: theme.spacing.md,
          padding: `${theme.spacing.sm + 2}px ${theme.spacing.md}px`,
          cursor: "pointer",
          background: isChecked ? ALGO_COLOR + "10" : theme.colors.surfaceAlt,
          border: `1px solid ${isChecked ? ALGO_COLOR + "40" : theme.colors.border}`,
          transition: "all 0.2s",
        }}
      >
        {/* Checkbox */}
        <div
          style={{
            width: 18,
            height: 18,
            border: `1.5px solid ${isChecked ? ALGO_COLOR : theme.colors.textDarker}`,
            background: isChecked ? ALGO_COLOR : "transparent",
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 1,
            transition: "all 0.2s",
          }}
        >
          {isChecked && <span style={{ color: "#000", fontSize: 11, fontWeight: 900 }}>✓</span>}
        </div>

        {/* Label */}
        <span
          style={{
            fontSize: 12,
            color: isChecked ? theme.colors.textMuted : theme.colors.textSecondary,
            letterSpacing: 0.5,
            lineHeight: 1.5,
            textDecoration: isChecked ? "line-through" : "none",
            transition: "all 0.2s",
            flex: 1,
          }}
        >
          Condition {parseInt(condition.id.slice(2)) + 1} — {condition.label}
        </span>

        {/* Info Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setActiveTooltip(activeTooltip === condition.id ? null : condition.id);
          }}
          style={{
            background: "transparent",
            border: `1px solid ${theme.colors.borderAlt}`,
            color: theme.colors.textMuted,
            width: 24,
            height: 24,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontSize: 12,
            fontWeight: 700,
            transition: "all 0.2s",
            flexShrink: 0,
            padding: 0,
          }}
          onMouseEnter={(e) => {
            e.target.style.borderColor = ALGO_COLOR;
            e.target.style.color = ALGO_COLOR;
          }}
          onMouseLeave={(e) => {
            e.target.style.borderColor = theme.colors.borderAlt;
            e.target.style.color = theme.colors.textMuted;
          }}
        >
          ?
        </button>
      </div>

      {/* Tooltip */}
      {activeTooltip === condition.id && (
        <div
          style={{
            marginTop: theme.spacing.sm,
            padding: theme.spacing.md,
            background: ALGO_COLOR + "15",
            border: `1px solid ${ALGO_COLOR}40`,
            borderRadius: 4,
            fontSize: 12,
            color: theme.colors.textSecondary,
            lineHeight: 1.6,
            letterSpacing: 0.3,
          }}
        >
          {condition.explanation}
        </div>
      )}
    </div>
  );
}
