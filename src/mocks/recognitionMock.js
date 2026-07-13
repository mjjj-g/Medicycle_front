// 인식 성공 (알약으로 분류된 경우)
export const mockRecognitionSuccess = {
  logId: 1023,
  form: "pill",
  confidence: 0.87,
  matched: false,
  medicationId: null,
  medicationName: null,
};

// 인식 실패 (AI가 제형을 못 정한 경우) - 수동 선택 화면으로 넘어가야 함
export const mockRecognitionUnknown = {
  logId: 1024,
  form: "unknown",
  confidence: 0.21,
  matched: false,
  medicationId: null,
  medicationName: null,
};

// 폐기 방법 안내 mock (form 별로)
export const mockDisposalGuides = {
  pill: {
    type: "일반약",
    form: "pill",
    steps: [
      "포장(PTP 시트, 병)에서 알약만 분리한다.",
      "물기가 없는 상태로 봉투에 담는다.",
      "가까운 폐의약품 수거함에 배출한다.",
    ],
    cautions: ["변기나 하수구에 버리지 마세요.", "일반쓰레기로 버리지 마세요."],
  },
  powder: {
    type: "일반약",
    form: "powder",
    steps: ["가루약은 원래 포장을 그대로 유지한 채 배출한다.", "물에 녹이지 않는다."],
    cautions: ["봉투를 뜯어서 하수구에 버리지 마세요."],
  },
  liquid: {
    type: "일반약",
    form: "liquid",
    steps: ["액상 약은 용기 뚜껑을 닫은 상태로 배출한다.", "따로 하수구에 흘려버리지 않는다."],
    cautions: ["용기를 비운 후 일반쓰레기로 버리지 마세요."],
  },
  ointment: {
    type: "일반약",
    form: "ointment",
    steps: ["연고는 튜브 뚜껑을 닫은 채로 배출한다."],
    cautions: ["내용물을 짜서 버리지 마세요."],
  },
};