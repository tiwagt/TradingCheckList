import { theme } from "../styles/theme";

export function AlgoValidatorStatus({ checkedCount }) {
  const getStatusMessage = () => {
    if (checkedCount === 5) {
      return { text: "VALID ALGO CANDLE — Proceed to entry confirmation", color: "#34D399", bg: "#1a5f46", icon: "✓" };
    } else if (checkedCount >= 3 && checkedCount <= 4) {
      return { text: "WEAK SIGNAL — Reduce position size and proceed with caution", color: "#F59E0B", bg: "#5a3705", icon: "⚡" };
    } else {
      return { text: "INVALID — Do not trade this candle", color: "#F87171", bg: "#5a1a1a", icon: "✗" };
    }
  };

  const status = getStatusMessage();

  return (
    <div
      style={{
        marginTop: theme.spacing.lg,
        padding: `${theme.spacing.md}px ${theme.spacing.md + 4}px`,
        background: status.bg,
        border: `1px solid ${status.color}40`,
        fontSize: 11,
        color: status.color,
        letterSpacing: 1.5,
        textAlign: "center",
      }}
    >
      {status.icon} {status.text}
    </div>
  );
}
