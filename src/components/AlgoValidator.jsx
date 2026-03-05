import { useState } from "react";
import { theme } from "../styles/theme";
import { algoConditions } from "../data/algoConditions";
import { AlgoCondition } from "./AlgoCondition";
import { AlgoValidatorStatus } from "./AlgoValidatorStatus";

const ALGO_COLOR = "#EC4899";


export function AlgoValidator({ algoChecked, onToggleAlgo, onResetAlgo }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState(null);

  const checkedCount = Object.values(algoChecked).filter(Boolean).length;
  const isComplete = checkedCount === 5;

  return (
    <div
      style={{
        marginBottom: theme.spacing.md,
        border: `1px solid ${isComplete ? ALGO_COLOR + "60" : theme.colors.border}`,
        background: isComplete ? ALGO_COLOR + "08" : theme.colors.surface,
        transition: "all 0.3s ease",
        overflow: "hidden",
      }}
    >
      {/* Section Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: theme.spacing.md,
          padding: `${theme.spacing.md + 2}px ${theme.spacing.lg}px`,
          cursor: "pointer",
          userSelect: "none",
        }}
        onClick={() => setIsOpen(!isOpen)}
      >
        {/* Badge */}
        <div
          style={{
            width: 42,
            height: 42,
            border: `2px solid ${ALGO_COLOR}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 11,
            fontWeight: 900,
            color: ALGO_COLOR,
            letterSpacing: 1,
            flexShrink: 0,
            background: isComplete ? ALGO_COLOR + "20" : "transparent",
          }}
        >
          A
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: theme.spacing.md }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: theme.colors.textPrimary, letterSpacing: 2 }}>
              ALGO CANDLE VALIDATOR
            </span>
            {isComplete && (
              <span style={{ fontSize: 10, color: ALGO_COLOR, letterSpacing: 2 }}>
                ✓ COMPLETE
              </span>
            )}
          </div>
          <div style={{ fontSize: 10, color: theme.colors.textMuted, letterSpacing: 1, marginTop: theme.spacing.xs }}>
            Verify all 5 conditions before confirming entry
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ display: "flex", alignItems: "center", gap: theme.spacing.lg, flexShrink: 0 }}>
          <div
            style={{
              width: 60,
              height: 3,
              background: theme.colors.border,
              borderRadius: 2,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${(checkedCount / 5) * 100}%`,
                background: ALGO_COLOR,
                transition: "width 0.3s ease",
              }}
            />
          </div>
          <span style={{ fontSize: 11, color: theme.colors.textMuted, width: 32, textAlign: "right" }}>
            {checkedCount}/5
          </span>
          <span
            style={{
              color: theme.colors.textDim,
              fontSize: 12,
              transform: isOpen ? "rotate(180deg)" : "none",
              transition: "transform 0.2s",
              display: "inline-block",
            }}
          >
            ▼
          </span>
        </div>
      </div>

      {/* Body */}
      {isOpen && (
        <div style={{ padding: `0 ${theme.spacing.lg}px ${theme.spacing.lg}px`, borderTop: `1px solid ${theme.colors.borderLight}` }}>
          <div style={{ paddingTop: theme.spacing.md }}>
            {/* Conditions List */}
            {algoConditions.map((condition) => (
              <AlgoCondition
                key={condition.id}
                condition={condition}
                isChecked={algoChecked[condition.id]}
                onToggle={onToggleAlgo}
                activeTooltip={activeTooltip}
                setActiveTooltip={setActiveTooltip}
              />
            ))}

            {/* Reset Button */}
            <div style={{ marginTop: theme.spacing.lg, display: "flex", justifyContent: "flex-end" }}>
              <button
                onClick={onResetAlgo}
                style={{
                  background: "transparent",
                  border: `1px solid ${theme.colors.borderAlt}`,
                  color: theme.colors.textMuted,
                  padding: "7px 16px",
                  fontSize: 11,
                  letterSpacing: 2,
                  fontFamily: theme.fonts.family,
                  cursor: "pointer",
                  transition: "all 0.2s",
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
                RESET VALIDATOR
              </button>
            </div>
          </div>

          {/* Status Indicator */}
          <AlgoValidatorStatus checkedCount={checkedCount} />
        </div>
      )}
    </div>
  );
}
