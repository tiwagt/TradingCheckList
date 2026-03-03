import { theme } from "../styles/theme";
import { useState } from "react";

export function ExportButton({ onExportJSON, onExportCSV, tradeCount }) {
  const [showMenu, setShowMenu] = useState(false);

  if (tradeCount === 0) {
    return null;
  }

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <button
        onClick={() => setShowMenu(!showMenu)}
        style={{
          background: "rgba(251, 146, 60, 0.2)",
          border: `1px solid #FB923C`,
          color: "#FB923C",
          padding: "7px 16px",
          fontSize: 11,
          letterSpacing: 2,
          fontFamily: theme.fonts.family,
          cursor: "pointer",
          transition: "all 0.2s",
        }}
        onMouseEnter={(e) => {
          e.target.style.background = "rgba(251, 146, 60, 0.3)";
        }}
        onMouseLeave={(e) => {
          e.target.style.background = "rgba(251, 146, 60, 0.2)";
        }}
      >
        📊 EXPORT ({tradeCount})
      </button>

      {showMenu && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            right: 0,
            marginTop: theme.spacing.xs,
            background: theme.colors.surface,
            border: `1px solid ${theme.colors.borderAlt}`,
            borderRadius: 4,
            zIndex: 1000,
            minWidth: 160,
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.5)",
          }}
        >
          <button
            onClick={() => {
              onExportJSON();
              setShowMenu(false);
            }}
            style={{
              width: "100%",
              textAlign: "left",
              background: "transparent",
              border: "none",
              color: theme.colors.textSecondary,
              padding: `${theme.spacing.md}px ${theme.spacing.md + 4}px`,
              fontSize: 11,
              fontFamily: theme.fonts.family,
              cursor: "pointer",
              borderBottom: `1px solid ${theme.colors.border}`,
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = theme.colors.surfaceAlt;
              e.target.style.color = "#FB923C";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "transparent";
              e.target.style.color = theme.colors.textSecondary;
            }}
          >
            📄 JSON
          </button>
          <button
            onClick={() => {
              onExportCSV();
              setShowMenu(false);
            }}
            style={{
              width: "100%",
              textAlign: "left",
              background: "transparent",
              border: "none",
              color: theme.colors.textSecondary,
              padding: `${theme.spacing.md}px ${theme.spacing.md + 4}px`,
              fontSize: 11,
              fontFamily: theme.fonts.family,
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = theme.colors.surfaceAlt;
              e.target.style.color = "#FB923C";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "transparent";
              e.target.style.color = theme.colors.textSecondary;
            }}
          >
            📊 CSV
          </button>
        </div>
      )}
    </div>
  );
}
