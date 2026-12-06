import type { ReactNode } from "react";

// 의존성 없이 쓰는 간단한 마크다운 렌더러: ##, ###, -, 1., **굵게**, 문단
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-semibold text-text">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  );
}

export default function Markdown({ source }: { source: string }) {
  const lines = source.split("\n");
  const out: ReactNode[] = [];
  let para: string[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  let key = 0;

  const flushPara = () => {
    if (para.length) {
      out.push(
        <p key={key++} className="leading-relaxed text-muted">
          {inline(para.join(" "))}
        </p>
      );
      para = [];
    }
  };
  const flushList = () => {
    if (list) {
      const Tag = list.ordered ? "ol" : "ul";
      out.push(
        <Tag
          key={key++}
          className={`space-y-2 pl-5 text-muted ${list.ordered ? "list-decimal" : "list-disc"} marker:text-signal`}
        >
          {list.items.map((it, i) => (
            <li key={i} className="leading-relaxed">
              {inline(it)}
            </li>
          ))}
        </Tag>
      );
      list = null;
    }
  };

  for (const line of lines) {
    const t = line.trim();
    if (!t) {
      flushPara();
      flushList();
    } else if (t.startsWith("### ")) {
      flushPara();
      flushList();
      out.push(
        <h3 key={key++} className="pt-2 font-display text-lg font-bold text-text">
          {t.slice(4)}
        </h3>
      );
    } else if (t.startsWith("## ")) {
      flushPara();
      flushList();
      out.push(
        <h2 key={key++} className="pt-6 font-display text-2xl font-bold text-text">
          {t.slice(3)}
        </h2>
      );
    } else if (/^[-*] /.test(t)) {
      flushPara();
      if (!list || list.ordered) {
        flushList();
        list = { ordered: false, items: [] };
      }
      list.items.push(t.slice(2));
    } else if (/^\d+\. /.test(t)) {
      flushPara();
      if (!list || !list.ordered) {
        flushList();
        list = { ordered: true, items: [] };
      }
      list.items.push(t.replace(/^\d+\. /, ""));
    } else {
      flushList();
      para.push(t);
    }
  }
  flushPara();
  flushList();

  return <div className="space-y-5">{out}</div>;
}
