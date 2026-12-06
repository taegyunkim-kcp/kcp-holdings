"use client";

import { useEffect, useState } from "react";
import { inquiryTypes, orgTypes, projectStages } from "@/lib/inquiry";

// Google Apps Script 웹 앱 URL (구글 시트 > 확장 프로그램 > Apps Script > 배포 > 웹 앱)
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzXeODug2GRHOybaks1XP0u6IHnCh3CdlJ6Gz1ISnZXzbU-WlsjIslsMegzfigBfrQSPw/exec";

const fieldClass =
  "w-full rounded-md border border-border bg-panel px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent";
const labelClass = "block text-xs font-mono text-muted mb-2";

function labelOf(list: readonly { value: string; label: string }[], value: FormDataEntryValue | null) {
  return list.find((i) => i.value === value)?.label ?? "";
}

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [inquiry, setInquiry] = useState("");

  // 서비스 페이지의 상담 버튼(/?inquiry=값#contact)에서 문의 유형을 미리 선택한다.
  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get("inquiry");
    if (v && inquiryTypes.some((t) => t.value === v)) setInquiry(v);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
      phone: formData.get("phone"),
      inquiryType: labelOf(inquiryTypes, formData.get("inquiryType")),
      orgType: labelOf(orgTypes, formData.get("orgType")),
      projectStage: labelOf(projectStages, formData.get("projectStage")),
    };

    try {
      // Apps Script 웹 앱은 CORS 프리플라이트를 지원하지 않으므로
      // no-cors 모드로 요청을 보낸다. 응답 본문은 읽을 수 없지만
      // 요청 자체는 정상적으로 시트에 기록된다.
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(payload),
      });
      setStatus("sent");
      form.reset();
      setInquiry("");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section-divider py-24">
      <div className="mx-auto max-w-2xl px-6">
        <p className="eyebrow mb-4">CONTACT</p>
        <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">문의하기</h2>
        <p className="mb-10 text-sm leading-relaxed text-muted">
          프로젝트 단계와 필요한 범위를 알려주시면 담당자가 확인 후 연락드립니다.
        </p>

        {status === "sent" ? (
          <div className="rounded-lg border border-signal/40 bg-panel p-6 text-sm text-muted">
            문의가 접수되었습니다. 빠르게 답변드리겠습니다.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className={labelClass} htmlFor="inquiryType">
                문의 유형
              </label>
              <select
                id="inquiryType"
                name="inquiryType"
                required
                value={inquiry}
                onChange={(e) => setInquiry(e.target.value)}
                className={fieldClass}
              >
                <option value="" disabled>
                  선택해 주세요
                </option>
                {inquiryTypes.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="orgType">
                  소속 유형
                </label>
                <select id="orgType" name="orgType" defaultValue="" className={fieldClass}>
                  <option value="">선택 안 함</option>
                  {orgTypes.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="projectStage">
                  프로젝트 단계
                </label>
                <select id="projectStage" name="projectStage" defaultValue="" className={fieldClass}>
                  <option value="">선택 안 함</option>
                  {projectStages.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className={labelClass} htmlFor="name">
                이름 / 회사명
              </label>
              <input id="name" name="name" required className={fieldClass} />
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="email">
                  이메일
                </label>
                <input id="email" name="email" type="email" required className={fieldClass} />
              </div>
              <div>
                <label className={labelClass} htmlFor="phone">
                  연락처 (선택)
                </label>
                <input id="phone" name="phone" type="tel" className={fieldClass} />
              </div>
            </div>
            <div>
              <label className={labelClass} htmlFor="message">
                문의 내용
              </label>
              <textarea id="message" name="message" required rows={5} className={fieldClass} />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="rounded-md bg-accent px-6 py-3 text-sm font-medium hover:bg-accent/90 transition-colors disabled:opacity-60"
            >
              {status === "sending" ? "전송 중..." : "문의 보내기"}
            </button>
            <p className="text-xs text-slate-500">
              문의 접수를 위해 이름·이메일·연락처·문의 내용을 수집하며, 문의 응대 후 지체 없이 파기합니다.{" "}
              <a href="/privacy" className="underline hover:text-slate-300">
                개인정보 처리 안내
              </a>
            </p>
            {status === "error" && (
              <p className="text-sm text-red-400">
                전송 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
