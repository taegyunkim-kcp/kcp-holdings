"use client";

import Link from "next/link";
import { useState } from "react";

export type InsightItem = {
  slug: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  draft: boolean;
};

export default function InsightList({ items }: { items: InsightItem[] }) {
  const categories = Array.from(new Set(items.map((i) => i.category)));
  const [active, setActive] = useState<string>("전체");
  const shown = active === "전체" ? items : items.filter((i) => i.category === active);

  return (
    <div>
      {categories.length > 1 && (
        <div className="mb-10 flex flex-wrap gap-2">
          {["전체", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              aria-pressed={active === c}
              className={
                "rounded-full border px-4 py-1.5 text-xs font-mono transition-colors " +
                (active === c
                  ? "border-signal text-signal"
                  : "border-border text-muted hover:border-muted hover:text-text")
              }
            >
              {c}
            </button>
          ))}
        </div>
      )}

      {shown.length === 0 ? (
        <p className="rounded-lg border border-border bg-panel p-8 text-sm text-muted">
          준비 중입니다. 곧 새로운 글로 찾아뵙겠습니다.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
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
              <h3 className="mt-4 font-display text-xl font-bold leading-snug">{p.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>
              <p className="mt-5 font-mono text-xs text-muted">{p.date}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
