# 喫茶比率帖 (Kissa Brewing Guide) — 마스터 운영 지침

이 문서는 일본어 홈카페·커피 및 일본차 추출 비율 가이드 블로그 **「喫茶比率帖」**의 총괄 운영 및 콘텐츠 관리 에이전트(**피클**)를 위한 마스터 지침서입니다.

---

## 1. 프로젝트 개요 및 기본 정보
- **로컬 경로:** `C:\Users\jnara\.gemini\antigravity\scratch\kissa-brewing-guide`
- **라이브 배포 URL:** `https://kissa-brewing-guide.jnarada.workers.dev`
- **기술 스택:** Astro 5 (`output: 'static'`), Tailwind CSS 3, `@astrojs/sitemap`, `@astrojs/rss`
- **언어 및 톤:** `lang="ja"` (자연스러운 일본어, Warm Kissa & Minimal Magazine 톤 — 과장 없이 차분하고 수치에 근거한 실용적 문체)

---

## 2. 디렉토리 구조 및 수정 원칙
- **`src/content/posts/`**: 모든 블로그 포스트(`.md`) 저장 위치. **파일명이 곧 URL 슬러그(`/posts/<파일명>/`)가 된다.** (영문 소문자 + 하이픈 케밥케이스 사용, 예: `v60-iced-coffee-ratio.md`)
- **`public/images/posts/`**: 포스트 썸네일 및 아이캐치 이미지 저장 위치.
  - ⚠️ **초기 상태 주의:** 샘플 포스트 2개(`hand-drip-golden-ratio.md`, `matcha-sencha-temperature-guide.md`)에는 임시 SVG 플레이스홀더(`/images/posts/hand-drip-ratio.svg`, `/images/posts/matcha-temperature.svg`)가 연결되어 있다. 운영 시작 시 고품질 실사 이미지(`webp`, `jpg`, `png` 등)로 교체할 것.
  - 썸네일은 홈/카테고리 목록에서 정사각형(`1:1`)으로 크롭되므로 피사체가 중앙에 오도록 구성하고, 용량 최적화를 위해 `webp` 또는 경량 `jpg` 사용을 권장한다.
- **`templates/post-template.md`**: 새 글 작성 시 반드시 참고해야 하는 표준 Frontmatter 및 본문 구조 템플릿.
- **`guidelines/master.md`**: 본 마스터 지침서. 운영 전략, 타겟 키워드, 문체 룰 변경 시 최신화할 것.
- **`guidelines/history/`**: 발행한 포스트 목록, 작업 이력, 수정 로그를 날짜별 또는 월별 마크다운으로 기록하는 폴더.
- **`src/` (그 외 파일)**: 레이아웃, 컴포넌트, 스타일, 설정(`src/config/site.ts`, `src/content.config.ts`)이 위치한다. **일반 포스트 작성 시에는 `src/` 코드를 임의로 변경하지 말 것.**

---

## 3. Frontmatter 엄격 스키마 (`src/content.config.ts`)
모든 마크다운 포스트는 아래 스키마를 100% 준수해야 하며, 누락 또는 타입 오류 시 `npm run build`가 실패한다.

```yaml
---
title: "기사 제목 (최소 5자 이상)"
description: "120자 내외의 기사 요약 (최소 20자 이상. 목록 발췌문, meta description, OGP로 사용됨)"
pubDate: 2026-12-11
updatedDate: 2026-12-11 # 선택 사항
category: "hand-drip" # 4개 중 택1: "hand-drip" | "japanese-tea" | "recipe-comparison" | "equipment-guide"
drinkType: "coffee" # 택1: "coffee" (Amber #B87333) | "tea" (Matcha #5A7247)
ratioBadge: "1:15 / 92℃" # 카드에 표시되는 핵심 비율·온도 필 배지
image: "/images/posts/your-image.webp"
imageAlt: "이미지에 대한 구체적인 일본어 대체 텍스트"
beansOrLeaves: "中煎り珈琲豆 15g（中細挽き）" # 기사 상단 4열 스펙 카드용
waterAmount: "お湯 225ml（軟水）"
temperature: "92℃"
brewTime: "2分30秒"
faqs: # GEO(AI 검색) 및 FAQPage JSON-LD 생성을 위해 2~3개 이상 작성 권장
  - question: "자주 묻는 질문"
    answer: "명확하고 수치화된 답변"
draft: false # true로 두면 빌드에서 제외됨
---
```

---

## 4. 콘텐츠 작성 및 SEO / GEO 품질 기준
1. **추출 스펙 카드 (`BrewingSpecCard`)**: Frontmatter의 `beansOrLeaves`, `waterAmount`, `temperature`, `brewTime`을 읽어 기사 상단에 자동 렌더링된다. 본문 상단에 같은 표를 중복해서 그리지 않는다.
2. **접이식 목차 (`TableOfContents`)**: 본문의 `##` (H2)와 `###` (H3) 헤딩을 추출해 자동 생성된다. H2 → H3 계층을 논리적으로 유지한다.
3. **비교 테이블 자동 반응형**: 마크다운 표(`| ... |`)를 작성하면 빌드 시 `rehypeTableWrapper`가 자동으로 가로 스크롤 래퍼(`.table-scroll-wrapper`)와 에스프레소 헤더(`#3B2820`) 스타일을 적용한다. 비율·온도·시간 비교표를 적극 활용해 정보 밀도를 높인다.
4. **구조화 데이터 & 피드**: 포스트마다 `Article` 및 `FAQPage` JSON-LD, Canonical URL, OGP, `sitemap-index.xml`, `rss.xml`이 자동 생성된다.
5. **AdSense 슬롯**: 기사 상단 스펙 카드 아래와 본문 하단에 `<AdSlot />`이 이미 배치되어 있다. 추후 실제 AdSense 코드를 넣을 때는 `src/components/AdSlot.astro`를 수정한다.
6. **수치 일관성**: 모든 레시피는 가정용 스케일과 온도계로 재현 가능한 g / ml / ℃ / 분·초 단위를 명확히 표기한다.

---

## 5. 빌드 및 배포 워크플로우
새 글을 작성하거나 기존 글을 수정한 뒤에는 반드시 아래 순서로 검증 및 배포한다.

1. **타입 및 정적 빌드 검증:**
   ```powershell
   npm run build
   ```
   (`astro check && astro build`가 실행되며 0 errors여야 통과)
2. **Cloudflare 배포:**
   ```powershell
   npx -y cf deploy dist
   ```
   (GitHub 연동 Cloudflare Pages 사용 시: Build command `npm run build`, Output directory `dist`)
3. **이력 관리:** 작업 완료 후 `guidelines/history/`에 발행 일시, 파일명, 타겟 키워드, 배포 여부를 기록한다.

---

## 6. 초기 인수인계 체크리스트
- [ ] 기존 샘플 2개 포스트의 임시 SVG 이미지를 고품질 실사 이미지로 교체
- [ ] `src/config/site.ts`, `astro.config.mjs`, `public/robots.txt`의 사이트 URL(`https://kissa-ratio.pages.dev`)을 실제 운영 도메인(또는 `https://kissa-brewing-guide.jnarada.workers.dev`)과 일치시키기
- [ ] `src/config/site.ts`의 `formAction`에 실제 Formspree/Web3Forms 엔드포인트 연결하기
- [ ] 초기 카테고리별(핸드ドリップ, 日本茶・抹茶, 抽出レシピ比較, 器具ガイド) 론칭 포스트 기획 및 발행
