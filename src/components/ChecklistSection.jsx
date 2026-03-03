import { theme, sectionStyles } from "../styles/theme";

export function ChecklistSection({
  section,
  isOpen,
  onToggle,
  progress,
  checked,
  onToggleItem,
  biases,
  onSetBias,
}) {
  const { done, total, pct } = progress;
  const complete = done === total;

  return (
    <div style={sectionStyles.container(section.color, section.bg, complete)}>
      {/* Section Header */}
      <div style={sectionStyles.header} onClick={onToggle}>
        {/* TF Badge */}
        <div style={sectionStyles.badge(section.color, complete)}>
          {section.label}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: theme.spacing.md }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: theme.colors.textPrimary, letterSpacing: 2 }}>
              {section.tf}
            </span>
            {complete && (
              <span style={{ fontSize: 10, color: section.color, letterSpacing: 2 }}>
                ✓ COMPLETE
              </span>
            )}
          </div>
          <div style={{ fontSize: 10, color: theme.colors.textMuted, letterSpacing: 1, marginTop: theme.spacing.xs }}>
            {section.role}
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
                width: `${pct}%`,
                background: section.color,
                transition: "width 0.3s ease",
              }}
            />
          </div>
          <span style={{ fontSize: 11, color: theme.colors.textMuted, width: 32, textAlign: "right" }}>
            {done}/{total}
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

      {/* Section Body */}
      {isOpen && (
        <div style={{ padding: `0 ${theme.spacing.lg}px ${theme.spacing.lg}px`, borderTop: `1px solid ${theme.colors.borderLight}` }}>
          <div style={{ paddingTop: theme.spacing.md }}>
            {/* Checklist Items */}
            {section.items.map((item) => (
              <div
                key={item.id}
                onClick={() => onToggleItem(item.id)}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: theme.spacing.md,
                  padding: `${theme.spacing.sm + 2}px ${theme.spacing.md}px`,
                  marginBottom: theme.spacing.xs + 2,
                  cursor: "pointer",
                  background: checked[item.id] ? section.color + "10" : theme.colors.surfaceAlt,
                  border: `1px solid ${checked[item.id] ? section.color + "40" : theme.colors.border}`,
                  transition: "all 0.2s",
                }}
              >
                <div
                  style={{
                    width: 18,
                    height: 18,
                    border: `1.5px solid ${checked[item.id] ? section.color : theme.colors.textDarker}`,
                    background: checked[item.id] ? section.color : "transparent",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: 1,
                    transition: "all 0.2s",
                  }}
                >
                  {checked[item.id] && (
                    <span style={{ color: "#000", fontSize: 11, fontWeight: 900 }}>✓</span>
                  )}
                </div>
                <span
                  style={{
                    fontSize: 12,
                    color: checked[item.id] ? theme.colors.textMuted : theme.colors.textSecondary,
                    letterSpacing: 0.5,
                    lineHeight: 1.5,
                    textDecoration: checked[item.id] ? "line-through" : "none",
                    transition: "all 0.2s",
                  }}
                >
                  {item.text}
                </span>
              </div>
            ))}

            {/* Bias Output Selector */}
            <div style={{ marginTop: theme.spacing.md, display: "flex", alignItems: "center", gap: theme.spacing.lg, flexWrap: "wrap" }}>
              <span style={{ fontSize: 10, color: theme.colors.textMuted, letterSpacing: 2 }}>
                {section.output}:
              </span>
              {section.outputOptions.map((opt) => (
                <button
                  key={opt}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSetBias(section.tf, opt);
                  }}
                  style={{
                    background: biases[section.tf] === opt ? section.color + "30" : "transparent",
                    border: `1px solid ${biases[section.tf] === opt ? section.color : theme.colors.borderAlt}`,
                    color: biases[section.tf] === opt ? section.color : theme.colors.textMuted,
                    padding: "5px 12px",
                    fontSize: 10,
                    letterSpacing: 1.5,
                    fontFamily: theme.fonts.family,
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
