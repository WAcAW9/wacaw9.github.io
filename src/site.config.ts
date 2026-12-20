// 블로그 기본 설정. 이 파일만 고치면 이름, 주소, 소개가 전체에 반영돼요.
export const SITE = {
  // 헤더와 푸터에 보이는 이름
  name: 'WAcAW9',
  // 블로그 주소 (GitHub Pages면 https://<아이디>.github.io)
  url: 'https://wacaw9.github.io',
  // GitHub 아이디. 프로필 사진(github.com/<아이디>.png)과 GitHub 링크에 써요.
  githubUser: 'WAcAW9',
  // 홈과 글 하단 소개 박스에 나오는 한 줄 소개
  intro: 'Hello, WAcAW9!',
  description: 'WAcAW9의 개발 블로그',
  lang: 'ko',
  // 반응 버튼 서버 주소. 비워 두면 각자 브라우저에만 저장돼요. (reactions-worker/README.md)
  reactionsApi: import.meta.env.PUBLIC_REACTIONS_API ?? '',
};

export const avatarUrl = `https://github.com/${SITE.githubUser}.png`;
export const githubUrl = `https://github.com/${SITE.githubUser}`;
