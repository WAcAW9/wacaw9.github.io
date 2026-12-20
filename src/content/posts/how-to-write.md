---
title: 이 블로그에 글 쓰는 법
date: 2026-12-20
description: 마크다운 파일 하나를 커밋하면 글이 올라가요. 맨 위 정보, 코드, 수식, 다이어그램, 이미지 쓰는 법을 정리했어요.
series: blog-guide
tags: [guide, markdown]
---

글은 `src/content/posts/` 폴더에 마크다운 파일로 추가해요. 파일 이름이 주소가 돼요. 예를 들어 `how-to-write.md`는 `/posts/how-to-write/`가 됩니다.

## 맨 위 정보

파일 맨 위에 `---`로 감싼 정보를 적어요. 날짜는 수정한 날이 아니라 여기 적은 날짜가 그대로 보여요.

```yaml title="src/content/posts/my-post.md"
---
title: 글 제목
date: 2026-12-20
description: 목록과 공유 미리보기에 나오는 한두 문장 (없으면 본문 앞부분)
series: blog-guide   # 시리즈로 묶을 때만
tags: [kotlin, coroutine]
draft: true          # 올리기 전에 숨겨 두고 싶을 때
---
```

## 코드

언어 이름 뒤에 `title="파일이름"`을 쓰면 위에 파일 이름이 붙고, `{2-3}`처럼 쓰면 그 줄이 강조돼요. 오른쪽 위 버튼으로 복사할 수 있어요.

```kotlin title="UserRepository.kt" {2-3}
suspend fun loadProfile(id: String) = coroutineScope {
    val user = async { api.user(id) }
    val posts = async { api.posts(id) }
    Profile(user.await(), posts.await())
}
```

## 수식

문장 안에서는 `$...$`, 따로 한 줄로는 `$$...$$`를 써요. 예를 들어 $E = mc^2$ 처럼요.

$$
T = \max_{1 \le i \le n} t_i + \varepsilon
$$

## 다이어그램

코드 블록 언어를 `mermaid`로 쓰면 그림으로 그려져요.

```mermaid
flowchart LR
  A[마크다운 작성] --> B[git push]
  B --> C[GitHub Actions 빌드]
  C --> D[GitHub Pages 게시]
```

## 이미지

이미지는 `public/images/`에 넣고 `/images/파일이름`으로 불러요. 누르면 크게 볼 수 있어요.

![글이 사이트가 되기까지의 흐름](/images/publish-flow.png)

### 표

| 하고 싶은 것 | 쓰는 법 |
| --- | --- |
| 시리즈로 묶기 | `series:`에 시리즈 키 |
| 태그 달기 | `tags: [a, b]` |
| 숨겨 두기 | `draft: true` |
