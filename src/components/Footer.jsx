import { theme } from "../styles/theme";

export function Footer() {
  return (
    <div
      style={{
        marginTop: theme.spacing.xxl,
        textAlign: "center",
        fontSize: 10,
        color: theme.colors.border,
        letterSpacing: 3,
      }}
    >
      PATIENCE IS THE EDGE — NEVER SKIP STEPS
    </div>
  );
}
