---
title: 시리즈와 태그로 글 묶기
date: 2026-12-21
description: 시리즈를 새로 만들고 글을 이어 붙이는 방법, 태그로 글을 걸러 보는 방법.
series: blog-guide
tags: [guide]
---

## 시리즈 만들기

`src/data/series.json`에 시리즈를 하나 추가해요. 키는 영어 소문자와 `-`로 짓고, 그 키가 시리즈 주소가 돼요.

```json title="src/data/series.json"
{
  "blog-guide": {
    "title": "블로그 사용법",
    "description": "이 블로그에 글을 쓰고 시리즈로 묶는 방법."
  },
  "kotlin-coroutine": {
    "title": "Kotlin 코루틴 깊게 보기",
    "description": "suspend의 원리부터 Flow까지."
  }
}
```

그다음 글 맨 위 정보에 `series: kotlin-coroutine`을 적으면 그 시리즈에 들어가요.

## 순서

시리즈 안의 순서는 글 날짜로 정해져요. 오래된 글이 1편이고, 새 글을 쓰면 맨 뒤에 붙어요. 미리 편 수를 정해 둘 필요는 없어요.

## 태그

`tags: [kotlin, coroutine]`처럼 적으면 글 목록과 글 위에 태그가 보여요. 태그를 누르면 홈에서 그 태그가 달린 글만 걸러서 볼 수 있어요.
