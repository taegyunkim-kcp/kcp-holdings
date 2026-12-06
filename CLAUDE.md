# KCP Holdings 회사 홈페이지 프로젝트

## 프로젝트 개요
주식회사 케이씨피홀딩스(KCP Holdings Co.,Ltd.)의 공식 회사 소개 웹사이트.
지식 컨설팅과 자회사 엔지니어링을 연결하는 지주회사로서의 신뢰감과 전문성을 전달하는 것이 목표.

## 회사 정보
- **회사명**: 주식회사 케이씨피홀딩스 (KCP Holdings Co.,Ltd.)
- **KCP의 의미**: Knowledge Consulting Platform
- **회사 형태**: 지주회사(Holdings). 자체 사업(컨설팅·기획·투자)과 자회사(엔지니어링·솔루션 개발)로 구성

## 그룹 구조

```
KCP Holdings (지주회사, Knowledge Consulting Platform)
  ├─ 자체 사업: AX 사업/상품 기획, 스타트업 컨설팅·투자,
  │            AI 데이터센터 구축 컨설팅·엔지니어링
  │
  ├─ Smart-E (자회사) — 환경·에너지
  │     └ xEMS 등 에너지관리솔루션 (KCP와 공동 개발)
  │
  └─ Smart-X (자회사) — IoT Everything
        └ 스마트팜/스마트팩토리 IoT, 군부대 스마트폰 보관함 등
```

## 핵심 사업영역 (홈페이지에 소개할 7개 사업, `lib/content.ts`의 `businessDomains`)

### KCP 자체 사업
1. **AX 사업·상품 기획 컨설팅** — AI 전환(AX) 시대 사업모델/상품 설계
2. **스타트업 컨설팅·투자** — 기술 기반 스타트업 사업화 컨설팅 및 투자

### KCP × Smart-E
3. **AI 데이터센터 구축 컨설팅·엔지니어링** — 사업기획·전력계통, 기술실사(TDD), 운영준비 (→ `/services/ai-datacenter`)
4. **xEMS 에너지관리솔루션** — 데이터센터 등 에너지 사용 모니터링·최적화
5. **AI기반 환경 관리** — 환경·산업 플랜트 AI/디지털트윈 (→ `/solutions/ai-wep`)

### Smart-X
6. **스마트팜·스마트팩토리 IoT** — 센서 단말~통신~모니터링~제어 end-to-end
7. **IoT 기반 군 스마트폰 보관함** (→ `/solutions/smartvault`)

## 디자인 방향
- **톤앤매너**: 기술적이고 신뢰감 있는 느낌, 지주회사다운 안정감
- **컬러**: 다크/블루 계열 (딥 네이비 #0B1120, 블루 포인트 #2F6FED, 시그널 시안 #22D3EE)
- **무드 레퍼런스**: 산업용 소프트웨어, B2B 기술 지주회사 사이트

## 사이트 구조
**홈(`/`)**: Header → Hero → About → 사업영역 → AI 데이터센터 대표 서비스(`DatacenterFeature`) → 인사이트 최신 3개(`InsightsPreview`, 공개 글이 없으면 숨김) → 그룹사 → 협력사(카드 클릭 시 회사 URL, URL 없으면 클릭 불가) → 문의하기 → Footer

**하위 페이지**
- `/services/ai-datacenter` — 상위 서비스: 생애주기, 3개 진입점, 그룹 역량, 대표 수행 경험, 상담 CTA
- `/services/ai-datacenter/planning-power` · `/tdd` · `/operational-readiness` — 고객 유형별 진입 페이지(`components/service/ServiceDetail.tsx` 템플릿 공용)
- `/insights`, `/insights/[slug]` — 콘텐츠 허브. 글은 상담으로 이어지는 유입 장치이며 하단 CTA가 관련 서비스 페이지로 연결됨
- `/solutions/ai-wep`, `/solutions/smartvault` — 개별 솔루션 페이지

**서비스 구조 원칙**: 운영준비는 'AI 데이터센터 구축 컨설팅·엔지니어링'에 속한 요소다. 상위 서비스 하나로 통합해 end-to-end를 보여 주되, 고객 유형별 진입점(개발사=사업기획·전력, 투자·대주단=TDD, 운영사·기관=운영준비)을 따로 둔다. 사업영역 카드는 늘리지 않는다.

## 콘텐츠 운영 규칙
- **고객사명·지역·부지 정보는 홈페이지 어디에도 쓰지 않는다.** 규모는 "40MW급"처럼 표기한다. 보고서 원문, 실사 결과·지적사항, 계약·제공자료 내용은 게시 금지.
- 대표 수행 경험은 `lib/datacenter.ts`의 `dcExperience`에서 관리한다. 수행 범위·상태가 비어 있으면 모바일에서는 표시하지 않고, 표에서는 빈 칸으로 둔다. 확인되지 않은 실적은 쓰지 않는다.
- 서비스 문구(서비스별 설명·접근 방식·산출물, 생애주기, 그룹 역량)는 `lib/datacenter.ts`에서 관리한다.
- 인사이트 글은 `content/insights/*.md` 한 파일이 한 편이다(파일명이 URL). frontmatter: title, date, category, service(planning-power|tdd|operational-readiness), summary, draft. `draft: true`는 운영 빌드에서 숨겨지고 개발 서버에서만 보인다. 검수 후 `draft`를 지우거나 false로 바꾸면 공개된다.
- 글에는 출처 없는 통계·법규 수치를 쓰지 않는다. 사용 시 공개 출처를 확인하고 본문에 밝힌다.
- 문의 폼은 Google 시트 + Apps Script(`google-apps-script/Code.gs`). 서비스 페이지 CTA는 `/?inquiry=값#contact`로 문의 유형을 미리 선택한다(값은 `lib/inquiry.ts`).

## 기술 스택
- **프레임워크**: Next.js (React) + TypeScript
- **스타일링**: Tailwind CSS
- **배포**: Vercel
- **문의 폼**: Google 시트 + Apps Script 웹앱 (무료)

## 개발 원칙
- 섹션 단위로 개발하고 매 단계 브라우저에서 확인 후 다음 단계로 진행
- 컴포넌트는 재사용 가능하게 분리 (Hero, BusinessDomains, GroupCompanies, PartnerCompanies, ContactForm, service/* 등)
- 반응형 디자인 필수 (모바일/태블릿/데스크톱)
- 코드는 TypeScript로 타입 안정성 확보
- 사업영역/그룹사/협력사 데이터는 `lib/content.ts`, AI 데이터센터 서비스 데이터는 `lib/datacenter.ts`에서 중앙 관리

## 참고 사항
- 이 프로젝트는 바이브 코딩 워크플로우를 익히기 위한 첫 실습 프로젝트이기도 함
- 여기서 익힌 Next.js + Tailwind 구조와 CLAUDE.md 작성 패턴은 향후 스마트팜 대시보드, EMS 모니터링 UI, Smart-E/Smart-X 서브 사이트 등 다른 프로젝트에도 재사용할 예정
- 향후 Smart-E, Smart-X 각각의 서브페이지(/smart-e, /smart-x) 분리 가능성 고려

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
