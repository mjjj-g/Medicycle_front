import { useSearchParams, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import PageHeader from "../components/PageHeader";
import { colors, spacing } from "../styles/theme";
import { mockDisposalGuides } from "../mocks/recognitionMock";

function GuidePage() {
  const [searchParams] = useSearchParams();
  const form = searchParams.get("form");
  const navigate = useNavigate();

  const guide = mockDisposalGuides[form];

  if (!guide) {
    return (
      <div style={{ padding: spacing.lg, maxWidth: 480, margin: "0 auto" }}>
        <Card>
          <p style={{ color: colors.danger, margin: 0 }}>가이드 정보를 찾을 수 없어요.</p>
          <div style={{ marginTop: spacing.md }}>
            <Button variant="outline" onClick={() => navigate("/")}>다시 인식하기</Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div style={{ padding: spacing.lg, maxWidth: 480, margin: "0 auto" }}>
      <PageHeader title="폐기 방법 안내" subtitle={`${guide.type} · ${guide.form}`} />

      <Card>
        <h4 style={{ marginTop: 0, color: colors.text }}>폐기 방법</h4>
        <ol style={{ paddingLeft: 20, margin: 0, color: colors.text, textAlign: "left" }}>
          {guide.steps.map((step, i) => (
            <li key={i} style={{ marginBottom: 6 }}>{step}</li>
          ))}
        </ol>
      </Card>

      <Card>
        <h4 style={{ marginTop: 0, color: colors.danger }}>⚠️ 주의사항</h4>
        <ul style={{ paddingLeft: 20, margin: 0, color: colors.text, textAlign: "left" }}>
          {guide.cautions.map((caution, i) => (
            <li key={i} style={{ marginBottom: 6 }}>{caution}</li>
          ))}
        </ul>
      </Card>

      <div style={{ marginTop: spacing.md }}>
        <Button onClick={() => navigate("/map")}>수거함 찾기</Button>
        <Button variant="outline" onClick={() => navigate("/")}>처음으로</Button>
      </div>
    </div>
  );
}

export default GuidePage;