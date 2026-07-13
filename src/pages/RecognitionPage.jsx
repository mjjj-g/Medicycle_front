import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import PageHeader from "../components/PageHeader";
import Spinner from "../components/Spinner";
import { colors, font, radius, spacing } from "../styles/theme";

const formLabels = {
  pill: { emoji: "💊", label: "알약" },
  powder: { emoji: "🧂", label: "가루약" },
  liquid: { emoji: "🧴", label: "물약" },
  ointment: { emoji: "🧴", label: "연고" },
};

function RecognitionPage() {
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [result, setResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validTypes = ["image/jpeg", "image/png", "image/jpg"];
    if (!validTypes.includes(file.type)) {
      setErrorMessage("jpg 또는 png 형식의 이미지만 업로드할 수 있어요.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setErrorMessage("이미지 용량은 10MB 이하만 가능해요.");
      return;
    }

    setErrorMessage(null);
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setResult(null);
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setErrorMessage(null);
    try {
      const formData = new FormData();
      formData.append("image", imageFile);
      formData.append("deviceId", "temp-device-001");

      const res = await fetch("http://localhost:8080/api/recognition", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();

      if (json.success) {
        setResult(json.data);
      } else {
        setErrorMessage(json.error.message);
      }
    } catch (err) {
      setErrorMessage("인식 중 문제가 발생했어요. 다시 시도해주세요.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleManualSelect = async (form) => {
    try {
      const res = await fetch(`http://localhost:8080/api/recognition/${result.logId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ manualType: null, manualForm: form }),
      });
      const json = await res.json();

      if (json.success) {
        navigate(`/guide?form=${form}`);
      } else {
        setErrorMessage(json.error.message);
      }
    } catch (err) {
      setErrorMessage("선택 처리 중 문제가 발생했어요.");
    }
  };

  const handleGoToGuide = () => {
    navigate(`/guide?form=${result.form}`);
  };

  return (
    <div style={{ padding: spacing.lg, maxWidth: 480, margin: "0 auto" }}>
      <PageHeader title="의약품 인식" subtitle="사진을 찍으면 AI가 제형을 분석해요" />

      <label
        style={{
          display: "block",
          padding: "16px",
          borderRadius: radius.md,
          border: `1.5px dashed ${colors.primary}`,
          color: colors.primary,
          fontSize: font.size.base,
          fontWeight: 600,
          cursor: "pointer",
          textAlign: "center",
        }}
      >
        📷 사진 선택하기
        <input
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileChange}
          style={{ display: "none" }}
        />
      </label>

      {errorMessage && (
        <Card>
          <p style={{ color: colors.danger, margin: 0 }}>{errorMessage}</p>
        </Card>
      )}

      {imagePreview && (
        <div style={{ marginTop: spacing.md }}>
          <img
            src={imagePreview}
            alt="미리보기"
            style={{
              width: "100%",
              maxWidth: 280,
              borderRadius: radius.md,
              border: `1px solid ${colors.border}`,
              display: "block",
            }}
          />
          <div style={{ marginTop: spacing.md }}>
            <Button onClick={handleAnalyze} disabled={isAnalyzing}>
              {isAnalyzing && <Spinner />}
              {isAnalyzing ? "분석 중..." : "분석하기"}
            </Button>
          </div>
        </div>
      )}

      {result && result.form !== "unknown" && (
        <Card>
          <p style={{ fontSize: font.size.lg, margin: 0 }}>
            {formLabels[result.form]?.emoji} <strong>{formLabels[result.form]?.label}</strong>
          </p>
          <p style={{ color: colors.textGray, fontSize: font.size.sm, marginTop: 4 }}>
            신뢰도 {Math.round(result.confidence * 100)}%
          </p>
          <div style={{ marginTop: spacing.md }}>
            <Button onClick={handleGoToGuide}>폐기 방법 확인하기</Button>
          </div>
        </Card>
      )}

      {result && result.form === "unknown" && (
        <Card>
          <p style={{ margin: 0 }}>제형을 정확히 인식하지 못했어요. 직접 선택해주세요.</p>
          <div style={{ display: "flex", gap: spacing.sm, flexWrap: "wrap", marginTop: spacing.md }}>
            {Object.entries(formLabels).map(([key, { emoji, label }]) => (
              <Button key={key} variant="outline" onClick={() => handleManualSelect(key)}>
                {emoji} {label}
              </Button>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

export default RecognitionPage;