// 문의 폼 선택지. 서비스 페이지 CTA(?inquiry=값)와 같은 값을 쓴다.
export const inquiryTypes = [
  { value: "dc-general", label: "AI 데이터센터 구축 컨설팅·엔지니어링(종합)" },
  { value: "dc-operational-readiness", label: "AI 데이터센터 운영준비 컨설팅" },
  { value: "dc-planning-power", label: "AI 데이터센터 사업기획·전력계통" },
  { value: "dc-tdd", label: "AI 데이터센터 기술실사(TDD)" },
  { value: "energy-ems", label: "에너지·EMS(xEMS)" },
  { value: "iot", label: "IoT·스마트 솔루션" },
  { value: "partnership", label: "협력·투자 제안" },
  { value: "other", label: "기타" },
] as const;

export const orgTypes = [
  { value: "developer", label: "개발사·시행사" },
  { value: "finance", label: "투자·금융기관" },
  { value: "operator", label: "운영사·공공기관" },
  { value: "other", label: "기타" },
] as const;

export const projectStages = [
  { value: "planning", label: "기획·검토 단계" },
  { value: "construction", label: "건설 중" },
  { value: "pre-opening", label: "준공 임박" },
  { value: "operating", label: "운영 중" },
  { value: "na", label: "해당 없음" },
] as const;
