import type { APIRoute } from 'astro';
import fs from 'node:fs/promises';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { SITE, avatarUrl } from '../../site.config';
import { getPosts, getSeries, fmtDate, type Post } from '../../lib/posts';

// 글마다 공유 섬네일(1200×630)을 빌드할 때 자동으로 만들어요.
export async function getStaticPaths() {
  const posts = await getPosts();
  return [
    { params: { slug: 'default' }, props: { post: null } },
    ...posts.map((p) => ({ params: { slug: p.id }, props: { post: p } })),
  ];
}

const root = process.cwd();
let fonts: { name: string; data: Buffer; weight: 500 | 700; style: 'normal' }[] | null = null;
let avatar: string | null | undefined;

async function loadFonts() {
  if (fonts) return fonts;
  const dir = path.join(root, 'node_modules/pretendard/dist/public/static/alternative');
  fonts = [
    { name: 'Pretendard', data: await fs.readFile(path.join(dir, 'Pretendard-Medium.ttf')), weight: 500, style: 'normal' },
    { name: 'Pretendard', data: await fs.readFile(path.join(dir, 'Pretendard-Bold.ttf')), weight: 700, style: 'normal' },
  ];
  return fonts;
}

async function loadAvatar() {
  if (avatar !== undefined) return avatar;
  try {
    const res = await fetch(avatarUrl, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(String(res.status));
    const buf = Buffer.from(await res.arrayBuffer());
    avatar = `data:${res.headers.get('content-type') ?? 'image/png'};base64,${buf.toString('base64')}`;
  } catch {
    avatar = null; // 네트워크가 없으면 프로필 사진 없이 만들어요
  }
  return avatar;
}

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): Node =>
  ({ type, props: { style, children, ...extra } });

export const GET: APIRoute = async ({ props }) => {
  const post = (props as { post: Post | null }).post;
  const series = post?.data.series ? (await getSeries()).find((s) => s.key === post.data.series) : undefined;
  const no = series && post ? series.posts.findIndex((x) => x.id === post.id) + 1 : 0;
  const title = post?.data.title ?? SITE.name;
  const kicker = series ? `${series.title} / ${no}편` : post ? '' : SITE.description;
  const av = await loadAvatar();

  const tree = h('div', {
    // satori는 padding을 크기에 더해서, 1200×630이 되도록 안쪽 크기를 줘요
    width: 1040, height: 486, display: 'flex', flexDirection: 'column', padding: '72px 80px',
    background: '#0d1117', color: '#e6edf3', fontFamily: 'Pretendard', position: 'relative',
  }, [
    h('div', { position: 'absolute', left: 0, top: 0, bottom: 0, width: 12, background: '#f7a81b' }),
    kicker ? h('div', { fontSize: 28, color: '#f7a81b', fontWeight: 500 }, kicker) : h('div', { height: 0 }),
    h('div', {
      marginTop: 28, fontSize: title.length > 28 ? 64 : 76, lineHeight: 1.25, fontWeight: 700, letterSpacing: -1.5,
      maxWidth: 1000, display: 'flex', wordBreak: 'keep-all',
    }, title),
    h('div', { marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 20 }, [
      av ? h('img', { width: 72, height: 72, borderRadius: 36, border: '2px solid #30363d' }, undefined, { src: av, width: 72, height: 72 }) : null,
      h('div', { display: 'flex', flexDirection: 'column', flex: 1 }, [
        h('div', { display: 'flex', fontSize: 26, fontWeight: 700 }, [
          h('span', {}, SITE.githubUser.toLowerCase()),
          h('span', { color: '#f7a81b' }, '.github.io'),
        ]),
        post ? h('div', { fontSize: 20, color: '#8b949e', marginTop: 4 }, fmtDate(post.data.date)) : h('div', { height: 0 }),
      ]),
      h('div', { display: 'flex', gap: 8 }, (post?.data.tags ?? []).slice(0, 3).map((t) =>
        h('div', { fontSize: 20, color: '#8b949e', border: '1px solid #30363d', borderRadius: 8, padding: '6px 14px' }, `#${t}`))),
    ].filter(Boolean)),
  ]);

  const svg = await satori(tree as never, { width: 1200, height: 630, fonts: await loadFonts() });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  return new Response(png, { headers: { 'content-type': 'image/png' } });
};
