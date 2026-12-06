import fs from "node:fs";
import path from "node:path";
import type { ServiceSlug } from "@/lib/datacenter";

// content/insights/*.md 한 파일이 글 한 편이다. 파일명이 곧 URL(slug)이다.
//
// ---
// title: 제목
// date: 2026-12-07
// category: 운영준비
// service: operational-readiness   (선택: planning-power | tdd | operational-readiness)
// summary: 목록에 보일 한 줄 요약
// draft: true                      (true면 운영 빌드에서 숨김, 개발 서버에서만 보임)
// ---
// 본문 (## 소제목, ### 소소제목, - 목록, 1. 번호 목록, **굵게**)

export type Insight = {
  slug: string;
  title: string;
  date: string;
  category: string;
  service?: ServiceSlug;
  summary: string;
  draft: boolean;
  body: string;
};

const dir = path.join(process.cwd(), "content", "insights");
const services: ServiceSlug[] = ["planning-power", "tdd", "operational-readiness"];

function parse(slug: string, raw: string): Insight {
  const text = raw.replace(/^﻿/, "").replace(/\r\n/g, "\n");
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const meta: Record<string, string> = {};
  let body = text;
  if (m) {
    for (const line of m[1].split("\n")) {
      const i = line.indexOf(":");
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
    body = m[2];
  }
  const service = services.find((s) => s === meta.service);
  return {
    slug,
    title: meta.title ?? slug,
    date: meta.date ?? "",
    category: meta.category ?? "기타",
    service,
    summary: meta.summary ?? "",
    draft: meta.draft === "true",
    body: body.trim(),
  };
}

export function getInsights(): Insight[] {
  if (!fs.existsSync(dir)) return [];
  const showDrafts = process.env.NODE_ENV !== "production";
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => parse(f.replace(/\.md$/, ""), fs.readFileSync(path.join(dir, f), "utf-8")))
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getInsight(slug: string): Insight | undefined {
  return getInsights().find((p) => p.slug === slug);
}
