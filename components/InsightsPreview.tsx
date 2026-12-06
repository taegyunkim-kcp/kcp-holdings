import Link from "next/link";
import { getInsights } from "@/lib/insights";

// 공개된 글이 없으면 섹션 자체를 그리지 않는다.
export default function InsightsPreview() {
  const latest = getInsights().slice(0, 3);
  if (latest.length === 0) return null;

  return (
    <section id="insights" className="section-divider py-24 break-keep">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-4">INSIGHTS</p>
            <h2 className="max-w-xl font-display text-3xl font-bold md:text-4xl">현장에서 정리한 관점</h2>
          </div>
          <Link href="/insights" className="shrink-0 text-sm font-medium text-signal transition-colors hover:text-text">
            전체 보기 <span className="ml-1">↗</span>
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {latest.map((p) => (
            <Link
              key={p.slug}
              href={`/insights/${p.slug}`}
              className="flex flex-col rounded-lg border border-border bg-panel p-7 transition-colors hover:border-accent/60"
            >
              <div className="flex items-center justify-between">
                <span className="eyebrow">{p.category}</span>
                {p.draft && (
                  <span className="rounded border border-border px-2 py-0.5 font-mono text-[10px] text-muted">초안</span>
                )}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold leading-snug">{p.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>
              <p className="mt-5 font-mono text-xs text-muted">{p.date}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
