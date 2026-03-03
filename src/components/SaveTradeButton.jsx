import { theme } from "../styles/theme";

export function SaveTradeButton({ onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        background: disabled ? "rgba(52, 211, 153, 0.1)" : "rgba(52, 211, 153, 0.2)",
        border: `1px solid ${disabled ? "#34D39960" : "#34D399"}`,
        color: disabled ? "#34D39960" : "#34D399",
        padding: "7px 16px",
        fontSize: 11,
        letterSpacing: 2,
        fontFamily: theme.fonts.family,
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "all 0.2s",
        opacity: disabled ? 0.5 : 1,
      }}
      title={disabled ? "Complete checklist to save trade" : "Save this trade to history"}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.target.style.background = "rgba(52, 211, 153, 0.3)";
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          e.target.style.background = "rgba(52, 211, 153, 0.2)";
        }
      }}
    >
      💾 SAVE TRADE
    </button>
  );
}
