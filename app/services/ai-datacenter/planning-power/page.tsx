import type { Metadata } from "next";
import ServiceDetail from "@/components/service/ServiceDetail";

export const metadata: Metadata = {
  title: "AI 데이터센터 사업기획·전력계통 컨설팅 | KCP Holdings",
  description:
    "AI 데이터센터의 사업 구상부터 전력 확보, 전력계통영향평가 대응까지 하나의 종합계획으로 정리합니다.",
};

export default function Page() {
  return <ServiceDetail slug="planning-power" />;
}
