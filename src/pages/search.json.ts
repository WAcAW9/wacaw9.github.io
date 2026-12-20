import type { APIRoute } from 'astro';
import { getPosts, getSeries, getTags, fmtDate, postUrl, seriesUrl, plainText } from '../lib/posts';

// 검색 창이 처음 열릴 때 한 번 내려받는 색인
export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const series = await getSeries();
  const tags = await getTags();
  const seriesOf = (k?: string) => series.find((s) => s.key === k);
  const items = [
    ...posts.map((p) => {
      const s = seriesOf(p.data.series);
      const no = s ? s.posts.findIndex((x) => x.id === p.id) + 1 : 0;
      return {
        kind: 'post',
        title: p.data.title,
        url: postUrl(p),
        meta: [fmtDate(p.data.date), s ? `${s.title} ${no}편` : ''].filter(Boolean).join(' / '),
        text: plainText(p.body ?? ''),
        tags: p.data.tags,
        series: s?.title ?? '',
      };
    }),
    ...series.map((s) => ({ kind: 'series', title: s.title, url: seriesUrl(s.key), meta: `시리즈 / ${s.posts.length}편`, text: s.description ?? '' })),
    ...tags.map(([t, n]) => ({ kind: 'tag', title: `#${t}`, url: `/?tag=${encodeURIComponent(t)}`, meta: `태그 / ${n}편` })),
  ];
  return new Response(JSON.stringify(items), { headers: { 'content-type': 'application/json' } });
};
