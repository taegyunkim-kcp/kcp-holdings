import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "개인정보 처리 안내 | KCP Holdings" };

const items = [
  ["수집 항목", "이름(회사명), 이메일, 연락처(선택), 문의 유형·소속 유형·프로젝트 단계, 문의 내용"],
  ["수집·이용 목적", "문의 접수 및 답변, 사업 협의 연락"],
  ["보유·이용 기간", "문의 응대 완료 후 지체 없이 파기합니다. 다만 관계 법령에 따라 보존이 필요한 경우 해당 기간 동안 보관합니다."],
  ["동의 거부 권리", "수집·이용에 동의하지 않을 수 있으나, 이 경우 문의 접수가 제한될 수 있습니다."],
  ["처리 위탁·보관", "문의 내용은 회사가 관리하는 Google 계정의 스프레드시트에 저장됩니다."],
  ["문의처", "주식회사 케이씨피홀딩스 (홈페이지 문의하기 폼 이용)"],
];

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="pt-24 break-keep">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <h1 className="text-3xl font-semibold">개인정보 처리 안내</h1>
          <p className="mt-4 text-slate-400">
            주식회사 케이씨피홀딩스는 홈페이지 문의하기를 통해 아래와 같이 개인정보를 처리합니다.
          </p>
          <dl className="mt-10 space-y-6">
            {items.map(([k, v]) => (
              <div key={k} className="border-t border-white/10 pt-4">
                <dt className="text-sm font-medium text-signal">{k}</dt>
                <dd className="mt-1 text-slate-300">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </main>
      <Footer />
    </>
  );
}
