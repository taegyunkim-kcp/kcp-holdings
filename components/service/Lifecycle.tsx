import Link from "next/link";
import { lifecycleStages, type ServiceSlug } from "@/lib/datacenter";

export default function Lifecycle({ highlight, compact = false }: { highlight?: ServiceSlug; compact?: boolean }) {
  return (
    <ol className={"grid gap-3 " + (compact ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2 sm:grid-cols-3 md:grid-cols-6")}>
      {lifecycleStages.map((stage, i) => {
        const active = highlight && stage.service === highlight;
        const base =
          "relative flex h-full flex-col rounded-lg border p-4 text-sm transition-colors " +
          (active
            ? "border-signal bg-panel2 text-text"
            : stage.service
              ? "border-accent/50 bg-panel text-text hover:border-signal/70"
              : "border-border bg-panel2/60 text-muted");
        const inner = (
          <>
            <span className="font-mono text-[11px] tracking-widest text-signal">{String(i + 1).padStart(2, "0")}</span>
            <span className="mt-2 font-display text-base font-bold">{stage.label}</span>
            {stage.service && !active && <span className="mt-2 text-xs text-muted">자세히 보기 ↗</span>}
            {active && <span className="mt-2 text-xs text-signal">현재 페이지</span>}
          </>
        );
        return (
          <li key={stage.label}>
            {stage.service && !active ? (
              <Link href={`/services/ai-datacenter/${stage.service}`} className={base}>
                {inner}
              </Link>
            ) : (
              <div className={base}>{inner}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
