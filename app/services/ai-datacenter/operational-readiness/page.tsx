import type { Metadata } from "next";
import ServiceDetail from "@/components/service/ServiceDetail";

export const metadata: Metadata = {
  title: "AI 데이터센터 운영준비 컨설팅 | KCP Holdings",
  description:
    "운영 개시 시점에 맞춰 AI 데이터센터의 운영 조직, 절차, 유지보수, 인수 체계를 함께 만드는 운영준비 컨설팅.",
};

export default function Page() {
  return <ServiceDetail slug="operational-readiness" />;
}
