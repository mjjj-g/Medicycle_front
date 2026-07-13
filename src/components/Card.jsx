import { colors, radius, spacing } from "../styles/theme";

function Card({ children }) {
  const style = {
    backgroundColor: colors.background,
    border: `1px solid ${colors.border}`,
    borderRadius: radius.md,
    padding: spacing.lg,
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    marginTop: spacing.md,
  };

  return <div style={style}>{children}</div>;
}

export default Card;