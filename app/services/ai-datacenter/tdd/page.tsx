import type { Metadata } from "next";
import ServiceDetail from "@/components/service/ServiceDetail";

export const metadata: Metadata = {
  title: "AI 데이터센터 기술실사(TDD) | KCP Holdings",
  description:
    "투자와 금융 의사결정 전에 AI 데이터센터의 설계와 시공 계획의 기술적 타당성과 리스크를 독립된 관점에서 검토합니다.",
};

export default function Page() {
  return <ServiceDetail slug="tdd" />;
}
