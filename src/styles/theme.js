export const theme = {
  colors: {
    background: "#000000",
    surface: "#0f0f0f",
    surfaceAlt: "#141414",
    border: "#1e1e1e",
    borderAlt: "#2a2a2a",
    borderLight: "#1a1a1a",
    text: "#ffffff",
    textPrimary: "#fff",
    textSecondary: "#fff",
    textTertiary: "#fff",
    textMuted: "#8ca8d7",
    textDim: "#444",
    textDarker: "#333",
  },
  fonts: {
    family: "aria, sans-serif",
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 28,
    xxxxl: 32,
  },
};

export const headerStyles = {
  container: {
    background: "linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%)",
    borderBottom: `1px solid ${theme.colors.borderAlt}`,
    padding: `${theme.spacing.xxxl}px ${theme.spacing.xxxxl}px ${theme.spacing.xl}px`,
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  contentWrapper: {
    maxWidth: 760,
    margin: "0 auto",
  },
  topRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    flexWrap: "wrap",
    gap: theme.spacing.md,
  },
  label: {
    fontSize: 11,
    letterSpacing: 6,
    color: theme.colors.textMuted,
    marginBottom: theme.spacing.xs,
  },
  title: {
    fontSize: 26,
    fontWeight: 900,
    letterSpacing: 3,
    color: theme.colors.textPrimary,
    margin: 0,
    textTransform: "uppercase",
  },
  subtitle: {
    fontSize: 11,
    color: "#C9A84C",
    letterSpacing: 4,
    marginTop: theme.spacing.xs,
  },
  infoRow: {
    display: "flex",
    gap: theme.spacing.md,
    marginTop: theme.spacing.md,
    flexWrap: "wrap",
  },
};

export const sectionStyles = {
  container: (color, bg, complete) => ({
    marginBottom: theme.spacing.md,
    border: `1px solid ${complete ? color + "60" : theme.colors.border}`,
    background: complete ? bg : theme.colors.surface,
    transition: "all 0.3s ease",
    overflow: "hidden",
  }),
  header: {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing.md,
    padding: `${theme.spacing.md + 2}px ${theme.spacing.lg}px`,
    cursor: "pointer",
    userSelect: "none",
  },
  badge: (color, complete) => ({
    width: 42,
    height: 42,
    border: `2px solid ${color}`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 11,
    fontWeight: 900,
    color: color,
    letterSpacing: 1,
    flexShrink: 0,
    background: complete ? color + "20" : "transparent",
  }),
};

export const inputStyles = {
  base: {
    background: theme.colors.surfaceAlt,
    border: `1px solid ${theme.colors.borderAlt}`,
    color: theme.colors.textPrimary,
    padding: "7px 12px",
    fontSize: 12,
    letterSpacing: 2,
    fontFamily: theme.fonts.family,
    outline: "none",
  },
  date: {
    color: theme.colors.textMuted,
  },
};

export const buttonStyles = {
  base: {
    background: "transparent",
    border: `1px solid ${theme.colors.borderAlt}`,
    color: theme.colors.textMuted,
    padding: "7px 16px",
    fontSize: 11,
    letterSpacing: 2,
    fontFamily: theme.fonts.family,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  resetButton: {
    marginLeft: "auto",
  },
  optionBase: {
    padding: "5px 12px",
    fontSize: 10,
    letterSpacing: 1.5,
    fontFamily: theme.fonts.family,
    cursor: "pointer",
    transition: "all 0.2s",
  },
};
