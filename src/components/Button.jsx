import { colors, font, radius } from "../styles/theme";

function Button({ children, onClick, variant = "primary", type = "button", disabled = false }) {
  const base = {
    padding: "12px 20px",
    borderRadius: radius.full, // 둥근 버튼
    border: "none",
    fontFamily: font.family,
    fontSize: font.size.base,
    fontWeight: 600,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    transition: "opacity 0.15s ease",
  };

  const variants = {
    primary: {
      backgroundColor: colors.primary,
      color: "#ffffff",
    },
    secondary: {
      backgroundColor: colors.primaryLight,
      color: colors.primary,
    },
    outline: {
      backgroundColor: "transparent",
      color: colors.primary,
      border: `1px solid ${colors.primary}`,
    },
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{ ...base, ...variants[variant] }}
    >
      {children}
    </button>
  );
}

export default Button;