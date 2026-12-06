import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Lifecycle from "@/components/service/Lifecycle";
import ServiceCta from "@/components/service/ServiceCta";
import { getDcService, type ServiceSlug } from "@/lib/datacenter";
import { getInsights } from "@/lib/insights";

export default function ServiceDetail({ slug }: { slug: ServiceSlug }) {
  const s = getDcService(slug);
  const related = getInsights().filter((p) => p.service === slug).slice(0, 3);

  return (
    <>
      <Header />
      <main className="pt-24 break-keep">
        <section className="relative overflow-hidden pb-16 pt-14 bg-grid-fade">
          <div className="mx-auto max-w-6xl px-6">
            <nav aria-label="breadcrumb" className="mb-6 font-mono text-xs text-muted">
              <Link href="/services/ai-datacenter" className="transition-colors hover:text-text">
                AI 데이터센터 구축 컨설팅·엔지니어링
              </Link>
              <span className="mx-2">/</span>
              <span className="text-text">{s.shortTitle}</span>
            </nav>
            <p className="eyebrow mb-4">{s.tag}</p>
            <h1 className="max-w-3xl font-display text-3xl font-bold leading-[1.15] md:text-5xl">{s.headline}</h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{s.summary}</p>
            <p className="mt-6 inline-flex rounded-full border border-border px-4 py-1.5 font-mono text-xs text-muted">
              대상 · {s.audience}
            </p>
            <div className="mt-8">
              <Link
                href={`/?inquiry=${s.inquiry}#contact`}
                className="inline-flex rounded-md bg-accent px-6 py-3 text-sm font-medium text-text transition-colors hover:bg-accent/90"
              >
                {s.ctaLabel}
              </Link>
            </div>
          </div>
        </section>

        <section className="section-divider py-16">
          <div className="mx-auto max-w-6xl px-6">
            <p className="eyebrow mb-4">{s.problemTitle}</p>
            <p className="max-w-3xl text-lg leading-relaxed text-text/90">{s.problem}</p>
          </div>
        </section>

        <section className="section-divider py-16">
          <div className="mx-auto max-w-6xl px-6">
            <p className="eyebrow mb-4">APPROACH</p>
            <h2 className="mb-10 font-display text-2xl font-bold md:text-3xl">{s.approachTitle}</h2>
            <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {s.approach.map((a, i) => (
                <li key={a.title} className="rounded-lg border border-border bg-panel p-6">
                  <span className="font-mono text-xs tracking-widest text-signal">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-display text-lg font-bold">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{a.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section-divider py-16">
          <div className="mx-auto max-w-6xl px-6 grid gap-10 md:grid-cols-2">
            <div>
              <p className="eyebrow mb-4">DELIVERABLES</p>
              <h2 className="font-display text-2xl font-bold md:text-3xl">주요 산출물</h2>
              <ul className="mt-6 space-y-3">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-3 text-sm text-muted md:text-base">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4">LIFECYCLE</p>
              <h2 className="font-display text-2xl font-bold md:text-3xl">전체 흐름 속 위치</h2>
              <p className="mt-3 mb-6 text-sm text-muted">
                단계별로 따로 맡기실 수도, 이어서 함께 진행하실 수도 있습니다.
              </p>
              <Lifecycle highlight={slug} compact />
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="section-divider py-16">
            <div className="mx-auto max-w-6xl px-6">
              <p className="eyebrow mb-4">INSIGHTS</p>
              <h2 className="mb-8 font-display text-2xl font-bold md:text-3xl">관련 인사이트</h2>
              <div className="grid gap-4 md:grid-cols-3">
                {related.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/insights/${p.slug}`}
                    className="rounded-lg border border-border bg-panel p-6 transition-colors hover:border-accent/60"
                  >
                    <h3 className="font-display text-lg font-bold leading-snug">{p.title}</h3>
                    <p className="mt-2 text-sm text-muted">{p.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <ServiceCta
          title="프로젝트 단계와 상황을 알려주세요"
          description="현재 단계와 필요한 범위를 남겨주시면 담당자가 확인 후 연락드립니다."
          inquiry={s.inquiry}
          label={s.ctaLabel}
        />
      </main>
      <Footer />
    </>
  );
}
