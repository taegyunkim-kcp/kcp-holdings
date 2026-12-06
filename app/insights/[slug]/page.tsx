import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Markdown from "@/components/insights/Markdown";
import ServiceCta from "@/components/service/ServiceCta";
import { getDcService } from "@/lib/datacenter";
import { getInsight, getInsights } from "@/lib/insights";

export function generateStaticParams() {
  return getInsights().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) return {};
  return {
    title: `${post.title} | KCP Holdings`,
    description: post.summary,
    openGraph: { title: post.title, description: post.summary, type: "article", locale: "ko_KR" },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) notFound();

  const service = post.service ? getDcService(post.service) : undefined;

  return (
    <>
      <Header />
      <main className="pt-24 break-keep">
        <article className="mx-auto max-w-3xl px-6 pb-16 pt-14">
          <nav aria-label="breadcrumb" className="mb-8 font-mono text-xs text-muted">
            <Link href="/insights" className="transition-colors hover:text-text">
              인사이트
            </Link>
            <span className="mx-2">/</span>
            <span>{post.category}</span>
          </nav>
          <div className="flex items-center gap-3">
            <p className="eyebrow">{post.category}</p>
            {post.draft && (
              <span className="rounded border border-border px-2 py-0.5 font-mono text-[10px] text-muted">
                초안 · 운영 사이트에는 표시되지 않음
              </span>
            )}
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold leading-[1.2] md:text-4xl">{post.title}</h1>
          <p className="mt-4 font-mono text-xs text-muted">{post.date}</p>
          <div className="mt-10">
            <Markdown source={post.body} />
          </div>
        </article>
        <ServiceCta
          title={service ? `${service.shortTitle}, 함께 준비하시겠어요?` : "프로젝트 상황을 알려주세요"}
          description={
            service
              ? service.summary
              : "현재 단계와 필요한 범위를 남겨주시면 담당자가 확인 후 연락드립니다."
          }
          inquiry={service ? service.inquiry : "dc-general"}
          label={service ? service.ctaLabel : "상담 요청"}
        />
      </main>
      <Footer />
    </>
  );
}
