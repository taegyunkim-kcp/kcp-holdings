import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Lifecycle from "@/components/service/Lifecycle";
import CapabilityMatrix from "@/components/service/CapabilityMatrix";
import ExperienceTable from "@/components/service/ExperienceTable";
import ServiceCta from "@/components/service/ServiceCta";
import { dcServices } from "@/lib/datacenter";

export const metadata: Metadata = {
  title: "AI 데이터센터 구축 컨설팅·엔지니어링 | KCP Holdings",
  description:
    "사업기획과 전력계통, 기술실사(TDD), 운영준비까지 AI 데이터센터의 기획부터 운영 개시까지 한 팀으로 지원합니다.",
};

export default function Page() {
  return (
    <>
      <Header />
      <main className="pt-24 break-keep">
        <section className="relative overflow-hidden pb-16 pt-14 bg-grid-fade">
          <div className="mx-auto max-w-6xl px-6">
            <p className="eyebrow mb-4">SERVICE · AI DATACENTER</p>
            <h1 className="max-w-3xl font-display text-3xl font-bold leading-[1.15] md:text-5xl">
              AI 데이터센터, 기획에서 운영 개시까지 <span className="text-accent">한 팀</span>으로
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
              KCP Holdings와 Smart-E가 사업기획과 전력계통, 기술실사(TDD), 운영준비까지 AI 데이터센터의 전 과정을
              컨설팅과 엔지니어링으로 지원합니다.
            </p>
            <div className="mt-8">
              <Link
                href="/?inquiry=dc-general#contact"
                className="inline-flex rounded-md bg-accent px-6 py-3 text-sm font-medium text-text transition-colors hover:bg-accent/90"
              >
                상담 요청
              </Link>
            </div>
          </div>
        </section>

        <section className="section-divider py-16">
          <div className="mx-auto max-w-6xl px-6">
            <p className="eyebrow mb-4">LIFECYCLE</p>
            <h2 className="mb-3 font-display text-2xl font-bold md:text-3xl">프로젝트 단계별로 함께합니다</h2>
            <p className="mb-8 max-w-2xl text-sm text-muted md:text-base">
              필요한 단계만 따로 맡기실 수도 있고, 이어서 함께 진행하실 수도 있습니다.
            </p>
            <Lifecycle />
          </div>
        </section>

        <section className="section-divider py-16">
          <div className="mx-auto max-w-6xl px-6">
            <p className="eyebrow mb-4">ENTRY POINTS</p>
            <h2 className="mb-10 font-display text-2xl font-bold md:text-3xl">어떤 도움이 필요하신가요</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {dcServices.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/ai-datacenter/${s.slug}`}
                  className="flex flex-col rounded-lg border border-border bg-panel p-7 transition-colors hover:border-accent/60"
                >
                  <span className="eyebrow">{s.tag}</span>
                  <h3 className="mt-4 font-display text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 font-mono text-xs text-muted">대상 · {s.audience}</p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{s.summary}</p>
                  <span className="mt-6 border-t border-border pt-5 text-sm font-medium text-signal">
                    자세히 보기 <span className="ml-1">↗</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section-divider py-16">
          <div className="mx-auto max-w-6xl px-6">
            <p className="eyebrow mb-4">GROUP CAPABILITY</p>
            <h2 className="mb-3 font-display text-2xl font-bold md:text-3xl">그룹의 역량을 하나로 묶습니다</h2>
            <p className="mb-8 max-w-2xl text-sm text-muted md:text-base">
              전략과 프로세스 설계부터 전력·에너지, 설비 모니터링, 시공 연계까지 필요한 역량을 한 창구로 제공합니다.
            </p>
            <CapabilityMatrix />
          </div>
        </section>

        <section className="section-divider py-16">
          <div className="mx-auto max-w-6xl px-6">
            <p className="eyebrow mb-4">TRACK RECORD</p>
            <h2 className="mb-8 font-display text-2xl font-bold md:text-3xl">대표 수행 경험</h2>
            <ExperienceTable />
          </div>
        </section>

        <ServiceCta
          title="프로젝트 단계와 상황을 알려주세요"
          description="현재 단계와 필요한 범위를 남겨주시면 담당자가 확인 후 연락드립니다."
          inquiry="dc-general"
          label="상담 요청"
        />
      </main>
      <Footer />
    </>
  );
}
