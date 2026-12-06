import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InsightList from "@/components/insights/InsightList";
import { getInsights } from "@/lib/insights";

export const metadata: Metadata = {
  title: "인사이트 | KCP Holdings",
  description: "AI 데이터센터 운영준비, 전력, 기술실사 등 KCP Holdings가 정리한 관점과 프레임워크.",
};

export default function Page() {
  const items = getInsights().map(({ slug, title, date, category, summary, draft }) => ({
    slug,
    title,
    date,
    category,
    summary,
    draft,
  }));
  return (
    <>
      <Header />
      <main className="pt-24 break-keep">
        <section className="relative overflow-hidden pb-12 pt-14 bg-grid-fade">
          <div className="mx-auto max-w-6xl px-6">
            <p className="eyebrow mb-4">INSIGHTS</p>
            <h1 className="max-w-3xl font-display text-3xl font-bold leading-[1.15] md:text-5xl">
              현장에서 정리한 관점과 프레임워크
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
              AI 데이터센터의 기획, 전력, 기술실사, 운영준비에 대해 KCP Holdings가 정리한 내용을 공유합니다.
            </p>
          </div>
        </section>
        <section className="section-divider py-14">
          <div className="mx-auto max-w-6xl px-6">
            <InsightList items={items} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
