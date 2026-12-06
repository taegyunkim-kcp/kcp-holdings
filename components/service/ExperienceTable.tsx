import { dcExperience } from "@/lib/datacenter";

export default function ExperienceTable() {
  return (
    <div>
      {/* 데스크톱: 표 */}
      <div className="hidden overflow-hidden rounded-lg border border-border md:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-panel2 font-mono text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-5 py-3 font-medium">구분</th>
              <th className="px-5 py-3 font-medium">규모</th>
              <th className="px-5 py-3 font-medium">수행 범위</th>
              <th className="px-5 py-3 font-medium">상태</th>
            </tr>
          </thead>
          <tbody>
            {dcExperience.map((e) => (
              <tr key={e.title} className="border-t border-border bg-panel">
                <td className="px-5 py-4 font-medium text-text">{e.title}</td>
                <td className="px-5 py-4 font-mono text-signal">{e.scale}</td>
                <td className="px-5 py-4 text-muted">{e.scope}</td>
                <td className="px-5 py-4 text-muted">{e.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 모바일: 카드. 값이 없는 항목은 표시하지 않는다 */}
      <div className="space-y-3 md:hidden">
        {dcExperience.map((e) => (
          <div key={e.title} className="rounded-lg border border-border bg-panel p-5">
            <div className="flex items-start justify-between gap-3">
              <p className="font-medium text-text">{e.title}</p>
              <span className="shrink-0 font-mono text-sm text-signal">{e.scale}</span>
            </div>
            {e.scope && <p className="mt-3 text-sm text-muted">{e.scope}</p>}
            {e.status && <p className="mt-2 text-xs font-mono text-muted">{e.status}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
