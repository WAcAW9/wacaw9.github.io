# Astro 개발 블로그 템플릿

GitHub Pages에 바로 올릴 수 있는 어두운 톤의 개발 블로그 템플릿입니다. 글은 마크다운 파일로 커밋하면 올라갑니다.

- 글 목록, 시리즈(카드 묶음), 태그로 걸러 보기
- 검색 (`⌘K` / `Ctrl K` / `/`)
- 목차와 읽기 진행 표시, 코드 블록 파일 이름·줄 강조·복사, 이미지 확대
- 수식(KaTeX), 다이어그램(Mermaid), 영상(YouTube·mp4)
- 아이콘으로 누르는 반응 버튼
- 사이트맵과 글별 공유 섬네일 자동 생성

## 시작하기

1. 이 저장소에서 **Use this template**(또는 Fork)로 내 저장소를 만듭니다. 저장소 이름을 `<아이디>.github.io`로 하면 `https://<아이디>.github.io`가 됩니다.
2. `src/site.config.ts`에서 이름, 주소, GitHub 아이디, 소개를 바꿉니다.
3. `public/icon.png`를 내 아이콘으로 바꿉니다 (정사각형 PNG).
4. 저장소 Settings → Pages → Build and deployment → Source를 **GitHub Actions**로 바꿉니다.
5. 기본 브랜치에 커밋하면 1~2분 뒤 사이트에 반영됩니다.

## 템플릿과 내 글을 나눠 쓰기 (선택)

템플릿은 `main`에서만 고치고, 내 설정과 글은 별도 브랜치에 두면 템플릿 업데이트를 받기 쉽습니다.

```bash
git checkout -b my-blog          # 내 글 브랜치 만들기
# site.config.ts, icon.png 수정, 글 추가 후 커밋
git push -u origin my-blog
```

그다음 Settings → General → Default branch를 `my-blog`로 바꾸면, 배포는 기본 브랜치에서만 일어납니다. 템플릿이 바뀌면 내 브랜치에서 `git merge main`으로 가져옵니다. 개인 설정은 `src/site.config.ts`, `public/icon.png`, `src/content/posts/`, `src/data/series.json`, `public/images/`에만 두면 충돌이 거의 없습니다.

## 글 쓰기

`src/content/posts/`에 마크다운 파일을 추가합니다. 파일 이름이 주소가 됩니다 (`my-post.md` → `/posts/my-post/`).

```markdown
---
title: 글 제목
date: 2026-12-20          # 글에 보이는 날짜 (수정일이 아님)
description: 한두 문장 요약 (선택)
series: my-series         # 시리즈로 묶을 때만 (선택)
tags: [kotlin, coroutine] # 선택
draft: true               # 숨겨 두기 (선택)
---

본문...
```

### 본문에서 쓸 수 있는 것

- 코드 블록: 언어 뒤에 `title="파일이름"`을 쓰면 위에 파일 이름이, `{2-3}`을 쓰면 그 줄이 강조됩니다.

  ````markdown
  ```kotlin title="UserRepository.kt" {2-3}
  val user = async { api.user(id) }
  ```
  ````

- 수식: 문장 안에서는 `$E = mc^2$`, 따로 한 줄로는 `$$ ... $$`
- 다이어그램: 코드 블록 언어를 `mermaid`로 쓰면 그림으로 그려집니다.
- 이미지: `public/images/`에 넣고 `![설명](/images/파일이름.png)` — 누르면 크게 보입니다.
- 영상: YouTube는 아래처럼 넣습니다. 쇼츠는 `class="video short"`로 쓰면 세로로 보입니다. 짧은 mp4는 `public/videos/`에 넣고 `<video src="/videos/a.mp4" controls></video>`.

  ```html
  <div class="video"><iframe src="https://www.youtube-nocookie.com/embed/영상ID" allowfullscreen></iframe></div>
  ```

## 시리즈

`src/data/series.json`에 시리즈 이름과 설명을 추가하고, 글의 `series:`에 그 키를 적습니다. 시리즈 안의 순서는 글 날짜순입니다.

```json
{
  "kotlin-coroutine": { "title": "Kotlin 코루틴 깊게 보기", "description": "suspend의 원리부터 Flow까지." }
}
```

## 반응 버튼

GitHub Pages는 정적 사이트라 반응 숫자를 저장할 곳이 없습니다. `reactions-worker/README.md`를 따라 Cloudflare Worker(무료)를 올리면 모든 방문자의 숫자가 모입니다. 안 올려도 버튼은 동작하고, 숫자는 각자 브라우저에만 저장됩니다.

## 내 컴퓨터에서 미리 보기

```bash
npm install
npm run dev
```

Windows에서는 `publish.bat`을 더블클릭하면 바뀐 내용을 커밋하고 올립니다.

공유 섬네일 글꼴은 [Pretendard](https://github.com/orioncactus/pretendard) (SIL OFL 1.1)를 씁니다.
