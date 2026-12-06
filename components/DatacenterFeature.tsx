import Link from "next/link";
import { dcExperience, dcServices } from "@/lib/datacenter";

export default function DatacenterFeature() {
  return (
    <section id="datacenter" className="section-divider py-24 break-keep">
      <div className="mx-auto max-w-6xl px-6">
        <p className="eyebrow mb-4">FEATURED SERVICE</p>
        <h2 className="mb-4 max-w-2xl font-display text-3xl font-bold md:text-4xl">
          AI 데이터센터, 기획에서 운영 개시까지
        </h2>
        <p className="mb-10 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
          사업기획과 전력계통, 기술실사(TDD), 운영준비를 하나의 흐름으로 지원합니다. 필요한 단계부터 시작하실 수 있습니다.
        </p>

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

        <div className="mt-10 flex flex-col gap-4 rounded-lg border border-border bg-panel2 p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-muted">대표 수행 경험</p>
            <p className="mt-2 text-sm text-text md:text-base">
              {dcExperience.map((e) => `${e.scale} ${e.title}`).join("  ·  ")}
            </p>
          </div>
          <Link
            href="/services/ai-datacenter"
            className="shrink-0 text-sm font-medium text-signal transition-colors hover:text-text"
          >
            서비스 전체 보기 <span className="ml-1">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
