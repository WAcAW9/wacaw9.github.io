// 블로그 기본 설정. 여기만 고치면 이름, 소개, 링크가 전체에 반영돼요.
export const SITE = {
  name: 'WAcAW9',
  url: 'https://wacaw9.github.io',
  githubUser: 'WAcAW9',
  // 홈과 글 하단 소개 박스에 나오는 한 줄 소개
  intro: 'Hello, WAcAW9!',
  description: 'WAcAW9의 개발 블로그',
  lang: 'ko',
  // 이모지 대신 아이콘으로 누르는 반응. 서버 주소가 없으면 각자 브라우저에만 저장돼요.
  // reactions-worker/README.md를 따라 Cloudflare Worker를 띄운 뒤 주소를 넣어 주세요.
  reactionsApi: import.meta.env.PUBLIC_REACTIONS_API ?? '',
};

export const avatarUrl = `https://github.com/${SITE.githubUser}.png`;
export const githubUrl = `https://github.com/${SITE.githubUser}`;
