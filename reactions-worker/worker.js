// 글 반응(좋아요·하트·배웠어요·멋져요) 숫자를 저장하는 작은 서버.
// Cloudflare Workers + KV 무료 요금제로 돌아가요.
//   GET  /reactions?slug=글주소   → {"like":3,"heart":1,...}
//   POST /reactions {slug,key,delta}

const KEYS = ['like', 'heart', 'bulb', 'spark'];

export default {
  async fetch(request, env) {
    const origin = request.headers.get('origin') || '';
    const allowed = (env.ALLOWED_ORIGIN || 'https://wacaw9.github.io').split(',');
    const cors = {
      'access-control-allow-origin': allowed.includes(origin) ? origin : allowed[0],
      'access-control-allow-methods': 'GET,POST,OPTIONS',
      'access-control-allow-headers': 'content-type',
      vary: 'origin',
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });

    const url = new URL(request.url);
    if (url.pathname !== '/reactions') return new Response('not found', { status: 404, headers: cors });
    const json = (data, status = 200) =>
      new Response(JSON.stringify(data), { status, headers: { ...cors, 'content-type': 'application/json' } });

    if (request.method === 'GET') {
      const slug = url.searchParams.get('slug');
      if (!slug || slug.length > 200) return json({ error: 'slug' }, 400);
      return json((await env.REACTIONS.get(slug, 'json')) || {});
    }

    if (request.method === 'POST') {
      let body;
      try { body = await request.json(); } catch { return json({ error: 'body' }, 400); }
      const { slug, key } = body || {};
      const delta = body?.delta === -1 ? -1 : 1;
      if (typeof slug !== 'string' || slug.length > 200 || !KEYS.includes(key)) return json({ error: 'input' }, 400);
      const counts = (await env.REACTIONS.get(slug, 'json')) || {};
      counts[key] = Math.max(0, (counts[key] || 0) + delta);
      await env.REACTIONS.put(slug, JSON.stringify(counts));
      return json(counts);
    }

    return json({ error: 'method' }, 405);
  },
};
