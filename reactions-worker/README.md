# 반응 버튼 서버

GitHub Pages는 정적 사이트라 반응 숫자를 저장할 곳이 없어요. 이 폴더의 작은 서버를 Cloudflare Workers(무료)에 올리면 모든 방문자의 숫자가 모여요. 서버를 안 올려도 버튼은 동작하지만, 숫자는 각자 브라우저에만 저장돼요.

## 올리는 법

1. [Cloudflare](https://dash.cloudflare.com) 계정을 만들어요.
2. 이 폴더에서 아래를 실행해요.

   ```bash
   npx wrangler login
   npx wrangler kv namespace create REACTIONS
   ```

3. 출력된 `id`를 `wrangler.toml`의 `여기에_KV_ID` 자리에 넣어요.
4. `npx wrangler deploy` 를 실행하면 `https://wacaw9-reactions.<계정>.workers.dev` 같은 주소가 나와요.
5. GitHub 저장소 → Settings → Secrets and variables → Actions → **Variables** 탭에서 `REACTIONS_API` 이름으로 그 주소를 넣어요.
6. 다음 배포부터 반응 숫자가 서버에 저장돼요.
