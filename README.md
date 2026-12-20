# wacaw9.github.io

WAcAW9의 블로그. [Astro](https://astro.build)로 만들고 GitHub Actions로 GitHub Pages에 올려요.

## 글 쓰기

`src/content/posts/`에 마크다운 파일을 추가하고 `main`에 커밋하면 1~2분 뒤 사이트에 반영돼요.

```markdown
---
title: 글 제목
date: 2026-12-20          # 글에 보이는 날짜 (수정일이 아님)
description: 한두 문장 요약 (선택)
series: kotlin-coroutine  # 시리즈로 묶을 때만 (선택)
tags: [kotlin, coroutine] # 선택
draft: true               # 숨겨 두기 (선택)
---

본문...
```

### 본문에서 쓸 수 있는 것

- 코드 블록: 언어 뒤에 `title="파일이름"`을 쓰면 위에 파일 이름이, `{2-3}`을 쓰면 그 줄이 강조돼요.

  ````markdown
  ```kotlin title="UserRepository.kt" {2-3}
  val user = async { api.user(id) }
  ```
  ````

- 수식: 문장 안에서는 `$E = mc^2$`, 따로 한 줄로는 `$$ ... $$`
- 다이어그램: 코드 블록 언어를 `mermaid`로 쓰면 그림으로 그려져요.
- 이미지: `public/images/`에 넣고 `![설명](/images/파일이름.png)` — 누르면 크게 보여요.

## 시리즈

`src/data/series.json`에 시리즈 이름과 설명을 추가하고, 글의 `series:`에 그 키를 적어요. 시리즈 안의 순서는 글 날짜순이에요.

## 설정

`src/site.config.ts`에서 이름, 한 줄 소개를 바꿀 수 있어요. 프로필 사진은 GitHub 프로필 사진을 그대로 써요.

## 기능

- 검색: 헤더 검색 버튼 또는 `⌘K` / `Ctrl K` / `/`
- 목차와 읽기 진행 표시, 코드 복사, 이미지 확대
- 수식(KaTeX), 다이어그램(Mermaid)
- 사이트맵(`/sitemap-index.xml`)과 글별 공유 섬네일(`/og/<글>.png`) 자동 생성
- 반응 버튼: `reactions-worker/README.md`를 따라 서버를 올리면 모든 방문자의 숫자가 모여요

## 처음 한 번만

저장소 Settings → Pages → Build and deployment → Source를 **GitHub Actions**로 바꿔 주세요.

## 내 컴퓨터에서 미리 보기

```bash
npm install
npm run dev
```

공유 섬네일 글꼴은 [Pretendard](https://github.com/orioncactus/pretendard) (SIL OFL 1.1)를 써요.
