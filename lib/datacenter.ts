// AI 데이터센터 구축 컨설팅·엔지니어링 서비스 콘텐츠.
// 문구를 고칠 때는 이 파일만 수정하면 서비스 페이지 전체에 반영된다.

export type ServiceSlug = "planning-power" | "tdd" | "operational-readiness";

export type DcService = {
  slug: ServiceSlug;
  tag: string;
  title: string;
  shortTitle: string;
  audience: string;
  summary: string;
  headline: string;
  problemTitle: string;
  problem: string;
  approachTitle: string;
  approach: { title: string; description: string }[];
  deliverables: string[];
  inquiry: string; // lib/inquiry.ts 의 value
  ctaLabel: string;
};

export const dcServices: DcService[] = [
  {
    slug: "planning-power",
    tag: "PLANNING & POWER",
    title: "사업기획 · 전력계통 컨설팅",
    shortTitle: "사업기획 · 전력계통",
    audience: "개발사 · 사업 추진 주체",
    summary:
      "AI 데이터센터의 사업 구상부터 전력 확보, 계통영향평가 대응까지 하나의 종합계획으로 정리합니다.",
    headline: "전력 확보까지 고려한 종합계획으로 사업의 출발선을 맞춥니다",
    problemTitle: "이런 고민이 있을 때",
    problem:
      "AI 데이터센터는 전력 확보 여부와 시기가 사업 일정과 사업성을 좌우합니다. 입지, 전력 수요, 계통 연계, 인허가가 따로 검토되면 뒤늦게 일정이 틀어지기 쉽습니다.",
    approachTitle: "접근 방식",
    approach: [
      { title: "사업 구상·입지 검토", description: "사업 목표와 규모에 맞춰 입지와 추진 방향을 정리합니다." },
      { title: "전력 수요·확보 방안", description: "단계별 전력 수요를 산정하고 확보 방안과 일정을 검토합니다." },
      { title: "계통연계·영향평가 대응", description: "전력계통영향평가 등 필요한 절차와 대응 자료를 준비합니다." },
      { title: "종합계획 수립", description: "사업·전력·인허가 검토를 하나의 추진계획과 리스크 목록으로 통합합니다." },
    ],
    deliverables: ["사업 종합계획서", "전력 확보·계통연계 검토서", "전력계통영향평가 대응 자료", "추진 일정 및 리스크 목록"],
    inquiry: "dc-planning-power",
    ctaLabel: "사업기획·전력 상담 요청",
  },
  {
    slug: "tdd",
    tag: "TECHNICAL DUE DILIGENCE",
    title: "기술실사(TDD)",
    shortTitle: "기술실사(TDD)",
    audience: "투자자 · 금융기관 · 개발사",
    summary:
      "투자와 금융 의사결정 전에 설계와 시공 계획의 기술적 타당성과 리스크를 독립된 관점에서 검토합니다.",
    headline: "의사결정에 필요한 기술 리스크를 분야별로 확인합니다",
    problemTitle: "이런 고민이 있을 때",
    problem:
      "대규모 투자와 금융 결정 전에는 설계, 설비, 운영 계획이 약속한 성능과 일정을 낼 수 있는지 독립적으로 확인해야 합니다. 분야마다 검토 기준이 달라 한 곳에서 일관되게 보기 어렵습니다.",
    approachTitle: "접근 방식",
    approach: [
      { title: "제공 자료 검토", description: "설계 문서와 계약, 사업 계획 자료를 검토해 확인할 쟁점을 정리합니다." },
      { title: "현장·설계 검토", description: "현장 상황과 설계 내용을 대조하며 분야별로 점검합니다." },
      { title: "분야별 평가", description: "전기, 통신, 보안, 운영준비도 등 분야별로 평가 기준에 맞춰 검토합니다." },
      { title: "핵심 리스크 조기 공유", description: "주요 리스크(Red Flag)는 최종 보고서 이전에 먼저 공유합니다." },
      { title: "보고서 작성", description: "평가 결과와 개선 권고를 정리한 보고서를 제공합니다. 필요 시 국·영문으로 작성합니다." },
    ],
    deliverables: ["분야별 평가 보고서", "핵심 리스크(Red Flag) 요약", "개선 권고 사항"],
    inquiry: "dc-tdd",
    ctaLabel: "기술실사 상담 요청",
  },
  {
    slug: "operational-readiness",
    tag: "OPERATIONAL READINESS",
    title: "운영준비 컨설팅",
    shortTitle: "운영준비",
    audience: "운영사 · 공공기관 · 개발사",
    summary:
      "준공 이후가 아니라 운영 개시 시점에 맞춰, 운영 조직과 절차, 유지보수·인수 체계를 함께 만듭니다.",
    headline: "준공이 끝이 아니라, 운영 첫날부터 안정적으로 돌아가도록 준비합니다",
    problemTitle: "이런 고민이 있을 때",
    problem:
      "시설이 준공돼도 운영 조직, 절차, 유지보수, 시험·인수 체계가 갖춰지지 않으면 운영 개시가 늦어지고 초기 장애 위험이 커집니다. 설계 단계의 목표 수준에 맞는 운영 체계를 미리 준비해야 합니다.",
    approachTitle: "운영준비 프레임워크",
    approach: [
      { title: "운영 전략·목표", description: "서비스 수준과 가동 목표, 운영 모델(직영·위탁 등)의 방향을 정합니다." },
      { title: "조직·인력 체계", description: "운영 조직과 역할·책임, 인력 규모와 교육 계획을 설계합니다." },
      { title: "절차·문서 체계", description: "SOP, MOP, EOP 등 운영 문서의 체계와 점검·보고 양식을 정립합니다." },
      { title: "유지보수·변경관리", description: "예방정비 계획과 비상 대응, 변경·사고 관리 체계를 마련합니다." },
      { title: "시운전·인수·교육", description: "시험 계획과 인수 기준, 운영 인력 훈련을 연결합니다." },
      { title: "운영 개시 로드맵", description: "개시 전 점검 항목과 단계별 일정을 정리해 운영 개시를 지원합니다." },
    ],
    deliverables: ["운영준비 로드맵", "운영 조직·역할 정의서", "운영 문서 체계도", "유지보수 계획서", "인수·개시 점검표"],
    inquiry: "dc-operational-readiness",
    ctaLabel: "운영준비 상담 요청",
  },
];

export function getDcService(slug: ServiceSlug): DcService {
  const s = dcServices.find((v) => v.slug === slug);
  if (!s) throw new Error(`unknown service: ${slug}`);
  return s;
}

// 생애주기. service 가 있으면 해당 서비스 페이지로 연결된다.
export const lifecycleStages: { label: string; service?: ServiceSlug }[] = [
  { label: "사업기획", service: "planning-power" },
  { label: "전력·인허가", service: "planning-power" },
  { label: "설계 검토" },
  { label: "기술실사", service: "tdd" },
  { label: "운영준비", service: "operational-readiness" },
  { label: "운영 개시" },
];

// 그룹 역량 매트릭스
export const capabilityMatrix = [
  { who: "KCP Holdings", role: "사업·운영 전략 수립, 프레임워크와 프로세스 설계, 종합계획 총괄" },
  { who: "Smart-E", role: "전력·에너지 분야 검토, xEMS 기반 에너지 운영 체계" },
  { who: "Smart-X", role: "IoT 기반 설비 모니터링·제어 체계" },
  { who: "협력사 네트워크", role: "시공, 전력설비, IT 인프라, 네트워크 모니터링 등 실행 연계" },
];

// 대표 수행 경험. 고객사명·지역은 쓰지 않는다. scope/status 가 비어 있으면 화면에 표시하지 않는다.
export type Experience = { title: string; scale: string; scope?: string; status?: string };

export const dcExperience: Experience[] = [
  { title: "데이터센터 사업기획", scale: "40MW급", scope: "사업기획, 전력계통영향평가 등 종합계획", status: "수행 완료" },
  { title: "데이터센터 클러스터 사업기획", scale: "120MW급", scope: "사업기획, 전력계통영향평가 등 종합계획", status: "수행 완료" },
  { title: "AI 데이터센터 TDD", scale: "200MW급", scope: "", status: "" },
];
