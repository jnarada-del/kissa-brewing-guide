# 喫茶比率帖 (Kissa Brewing Guide) — 마스터 운영 지침

이 문서는 일본어 홈카페·커피 및 일본차 추출 비율 가이드 블로그 **「喫茶比率帖」**의 총괄 운영 및 콘텐츠 관리 에이전트(**피클**)를 위한 마스터 지침서입니다.

---

## 1. 프로젝트 개요 및 기본 정보
- **로컬 경로:** `C:\Users\jnara\.gemini\antigravity\scratch\kissa-brewing-guide`
- **라이브 배포 URL:** `https://brewkissa.com` (2026-12-21 커스텀 도메인 연결. Cloudflare Pages `kissa-brewing-guide.pages.dev`와 `www.brewkissa.com`도 같은 빌드를 서빙하지만 canonical·sitemap·RSS·OG는 모두 brewkissa.com 기준. 주소를 바꿀 땐 `src/config/site.ts`, `astro.config.mjs`, `public/robots.txt` 세 곳.)
- **기술 스택:** Astro 5 (`output: 'static'`), Tailwind CSS 3, `@astrojs/sitemap`, `@astrojs/rss`
- **언어 및 톤:** `lang="ja"` (자연스러운 일본어, Warm Kissa & Minimal Magazine 톤 — 과장 없이 차분하고 수치에 근거한 실용적 문체)

---

## 2. 디렉토리 구조 및 수정 원칙
- **`src/content/posts/`**: 모든 블로그 포스트(`.md`) 저장 위치. **파일명이 곧 URL 슬러그(`/posts/<파일명>/`)가 된다.** (영문 소문자 + 하이픈 케밥케이스 사용, 예: `v60-iced-coffee-ratio.md`)
- **`public/images/posts/`**: 포스트 썸네일 및 아이캐치 이미지 저장 위치.
  - 샘플 포스트 2편의 임시 SVG 플레이스홀더는 2026-12-11에 실사 스튜디오 사진(`hand-drip-golden-ratio.jpg`, `matcha-sencha-temperature-guide.jpg`, 1200×1200, 텍스트 없음)으로 교체 완료. 이후 새 글도 같은 톤(Warm Kissa & Minimal Magazine, 텍스트 없는 1:1 중앙 피사체)의 실사 이미지를 쓴다. 구 SVG 2개는 참고용으로 남겨 두었고 본문에서는 쓰지 않는다.
  - **OG 기본 이미지:** `public/images/og/og-default.jpg` (1200×630). OG·Twitter 카드용 이미지는 반드시 JPG/PNG를 쓴다. SVG는 X·페이스북·카카오 미리보기에서 렌더되지 않는다.
  - 썸네일은 홈/카테고리 목록에서 정사각형(`1:1`)으로 크롭되므로 피사체가 중앙에 오도록 구성하고, 용량 최적화를 위해 `webp` 또는 경량 `jpg`(1200px·q82 기준 100~180KB) 사용을 권장한다.
  - **본문 중간 이미지 (2026-12-11 확정):** 기사 1편당 **대표 이미지 1장 + 본문 중간 이미지 5~7장 = 총 6~8장 고정**. 본문 이미지는 **텍스트·로고가 없는 실사풍 가로형 16:10(1200×751, q82, 100~180KB)**, Warm Kissa 톤으로 통일하고 `v60-vs-kalita-wave-<테마>.jpg`처럼 글 슬러그 + 테마로 파일명을 짓는다. 모든 이미지에는 구체적인 일본어 alt를 달고, 바로 다음 줄에 한 줄 캡션(평문, 이탤릭 금지)을 둔다.
- **`templates/post-template.md`**: 새 글 작성 시 반드시 참고해야 하는 표준 Frontmatter 및 본문 구조 템플릿.
- **`guidelines/master.md`**: 본 마스터 지침서. 운영 전략, 타겟 키워드, 문체 룰 변경 시 최신화할 것.
- **`guidelines/history/`**: 발행한 포스트 목록, 작업 이력, 수정 로그를 날짜별 또는 월별 마크다운으로 기록하는 폴더.
- **`src/pages/404.astro` · `public/favicon.svg`**: 브랜드 톤(일본어 Warm Kissa) 404 안내 페이지와 찻잔 심몈 파비콘. `BaseLayout`이 `/favicon.svg`를 참조하며, 정적 빌드는 `dist/404.html`을 생성한다. OG 기본 이미지는 `public/images/og/og-default.jpg`(1200×630).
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
7. **본문 이미지 분량·배치 (2026-12-11 확정)**: 기사 1편당 **총 6~8장(대표 이미지 1장 + 본문 중간 5~7장)으로 고정**한다. 벤치마킹 상위 일본 커피 블로그처럼 본문을 읽으며 눈으로 따라갈 수 있게, ①구조·원리 설명 섹션 ②레시피·주입(蒸らし 포함) 섹션 ③맛·마무리 섹션에 각각 1장 이상을 넣고, 긴 섹션은 2장까지 나눠 배치한다.
   - 마크다운은 `![일본어 alt 설명](/images/posts/<슬러그>-<테마>.jpg)` + 바로 다음 줄 캡션 1줄. 캡션은 사진이 무엇을 보여 주는지 한 문장으로 쓰고, 이탤릭·굵게를 쓰지 않는다.
   - 사진에 글자·간판·로고·손글씨가 들어가면 다시 생성한다. 생성 후 `read_file`로 6장 모두 직접 눈으로 검수하고(텍스트 유무·구도·톤), 1200px 폭·q82로 줄여 100~180KB로 맞춘 뒤 커밋한다.

---

## 5. 빌드 및 배포 워크플로우
새 글을 작성하거나 기존 글을 수정한 뒤에는 반드시 아래 순서로 검증 및 배포한다.

1. **타입 및 정적 빌드 검증:**
   ```bash
   npm run build
   ```
   (`astro check && astro build`가 실행되며 0 errors여야 통과. Node 22+와 `npm ci`가 필요하다.)
2. **배포 (GitHub → Cloudflare Pages 자동 배포):**
   ```bash
   git add .
   git commit -m "작업 내용"
   git push origin main
   ```
   Cloudflare Pages가 `main` 브랜치를 감지해 Build command `npm run build`, Output directory `dist`로 **1~2분 내 자동 배포**한다. 수동 배포가 필요할 때만 `npx wrangler pages deploy dist --project-name=kissa-brewing-guide`를 쓴다.
   - ⚠️ `npx -y cf deploy dist`는 Cloudflare CLI가 아닌 잘못된 명령이다. 쓰지 않는다.
3. **이력 관리:** 작업 완료 후 `guidelines/history/`에 발행 일시, 파일명, 타겟 키워드, 배포 여부를 기록한다.
4. **배포 확인:** 푸시 1~2분 뒤 `https://brewkissa.com/`, `/sitemap-index.xml`, 없는 URL의 404 응답을 확인한다. 반영되지 않으면 Cloudflare Pages 자동 배포 설정을 점검한다.

---

## 6. 초기 콘텐츠 로드맵 & 운영 주기 (2026-12-11 확정)

### 6-1. 운영 주기
- **월~토: 하루 2편**, **일요일: 1편** (주 13편). 발행은 오전·저녁 2회차로 나누고, 일요일은 오전 1회차만 둔다.
- 4개 카테고리(`hand-drip` / `japanese-tea` / `recipe-comparison` / `equipment-guide`)를 **주 단위 3:3:3:3 + 1** 비율로 돌려 한 카테고리에 쏠리지 않게 한다.
- 새 글은 기존 글에서 내부링크 1개 이상, `faqs` 3개, 비교표 1개 이상을 기본값으로 한다(비율 비교 → 상세편 구조).
- 매주 월요일 오전, 지난주 발행 편수·색인 상태·유입을 `guidelines/history/`에 주간 단위로 요약한다.

### 6-2. 1주차 론칭 8편 (4개 카테고리 각 2편)
2026-12-11 점검 보고서에서 도출한 후보(일본어 자동완성 실측, `hl=ja&gl=jp`). 기존 2편(1:15 핸드드립 / 일본차 湯温)의 비교표에서 심화편으로 내부링크를 걸어 카니벌라이제이션을 피한다.

| 순번 | 발행 | 카테고리 | 가제(일본어) | 타겟 키워드 | 근거 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | 월 1회차 | hand-drip | アイスコーヒーの黄金比率｜急冷式「4:3:3」で薄くならない淹れ方 | アイスコーヒー 比率 / 急冷 比率 / 氷 比率 | 자동완성 10개 변형 |
| 2 | 월 2회차 | japanese-tea | 玉露の淹れ方｜50〜60℃・6g/60mlで出す旨味の限界 | 玉露 淹れ方 / 玉露 淹れ方 温度 | 자동완성 2건·의도 명확 |
| 3 | 화 1회차 | recipe-comparison | ハリオV60 vs カリタウェーブ｜同じ豆・同じ比率で飲み比べ | ドリッパー 比較 / カリタ ハリオ 比較 | 자동완성 10개 변형 |
| 4 | 화 2회차 | equipment-guide | コーヒースケールの選び方｜0.1g単位・タイマー付きを家庭用で選ぶ | コーヒースケール おすすめ / 初心者 / タニタ | 자동완성 10개 변형 |
| 5 | 수 1회차 | hand-drip | 水出しコーヒーの比率と作り方｜1:10で一晩、500mlボトル対応 | 水出しコーヒー 比率 / 作り方 500ml / パックなし | 자동완성 10개 변형 |
| 6 | 수 2회차 | japanese-tea | ほうじ茶の淹れ方｜急須で95℃・5g/200ml、香ばしさを出すコツ | ほうじ茶 淹れ方 / 急須 何グラム / 急須なし | 자동완성 10개 변형 |
| 7 | 목 1회차 | recipe-comparison | エスプレッソの抽出比率｜1:2とミルク比率で変わるラテの味 | エスプレッソ 比率 / ラテ 比率 / アメリカーノ | 자동완성 10개 변형 |
| 8 | 목 2회차 | equipment-guide | 温度調節ケトルの選び方｜92℃を再現する電気ケトル比較 | コーヒー ケトル おすすめ / 温度調節 / 電気 | 자동완성 10개 변형 |

- 8편은 하루 2편 기준 **4일 분량**이다. 1주차 월~목에 위 표를 소화하고, 금~일은 반응이 좋은 카테고리의 후속편(예: 水出し500ml 응용, 急須なしのほうじ茶)으로 채운다.
- 이 8편이 끝나면 카테고리별 편수가 hand-drip 3 · japanese-tea 3 · recipe-comparison 2 · equipment-guide 2가 된다.
- 2주차 이후는 매주 키워드 리서치로 13편을 편성한다. AdSense는 **10~15편 누적 후** 신청한다.

---

## 7. 초기 인수인계 체크리스트
- [x] 기존 샘플 2개 포스트의 임시 SVG 이미지를 고품질 실사 이미지로 교체 (2026-12-11, 1200×1200 JPG)
- [x] `src/config/site.ts`, `astro.config.mjs`, `public/robots.txt`, `guidelines/master.md`의 사이트 URL을 `https://kissa-brewing-guide.pages.dev`로 통일 (2026-12-11)
- [x] `src/config/site.ts`의 `formAction`에 실제 Web3Forms 엔드포인트 연결 (2026-12-11, 수신 메일 `jnarada@gmail.com` 확정)
- [x] 404 페이지·파비콘 추가, 빈 광고 슬롯 가드, 본문 `**` 깨짐 수정 (2026-12-11)
- [ ] 초기 카테고리별(ハンドドリップ, 日本茶・抹茶, 抽出レシピ比較, 器具ガイド) 론칭 포스트 발행 — 로드맵은 6-2 참조
