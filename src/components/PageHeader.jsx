import { colors, font, spacing } from "../styles/theme";

function PageHeader({ title, subtitle }) {
  return (
    <div style={{ marginBottom: spacing.lg }}>
      <h1 style={{ fontSize: font.size.xl, fontWeight: 700, color: colors.text, margin: 0 }}>
        {title}
      </h1>
      {subtitle && (
        <p style={{ fontSize: font.size.sm, color: colors.textGray, marginTop: 4 }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default PageHeader;