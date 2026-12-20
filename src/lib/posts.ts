import { getCollection, type CollectionEntry } from 'astro:content';
import seriesData from '../data/series.json';

export type Post = CollectionEntry<'posts'>;
type SeriesMeta = { title: string; description?: string };
const SERIES = seriesData as Record<string, SeriesMeta>;

export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function fmtDate(d: Date) {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())}`;
}

export const postUrl = (p: Post) => `/posts/${p.id}/`;
export const seriesUrl = (key: string) => `/series/${key}/`;
export const seriesTitle = (key: string) => SERIES[key]?.title ?? key;

export type Series = {
  key: string;
  title: string;
  description?: string;
  posts: Post[]; // 오래된 글부터
  first: Date;
  last: Date;
};

export async function getSeries(): Promise<Series[]> {
  const posts = await getPosts();
  const map = new Map<string, Post[]>();
  for (const p of posts) {
    if (!p.data.series) continue;
    if (!map.has(p.data.series)) map.set(p.data.series, []);
    map.get(p.data.series)!.push(p);
  }
  const list: Series[] = [];
  for (const [key, ps] of map) {
    ps.sort((a, b) => a.data.date.valueOf() - b.data.date.valueOf());
    list.push({
      key,
      title: seriesTitle(key),
      description: SERIES[key]?.description,
      posts: ps,
      first: ps[0].data.date,
      last: ps[ps.length - 1].data.date,
    });
  }
  // 최근에 글이 추가된 시리즈부터
  return list.sort((a, b) => b.last.valueOf() - a.last.valueOf());
}

export function seriesIndex(s: Series, p: Post) {
  return s.posts.findIndex((x) => x.id === p.id) + 1;
}

export async function getTags() {
  const posts = await getPosts();
  const count = new Map<string, number>();
  for (const p of posts) for (const t of p.data.tags) count.set(t, (count.get(t) ?? 0) + 1);
  return [...count.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export function plainText(md: string) {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~|-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function excerpt(p: Post, n = 120) {
  if (p.data.description) return p.data.description;
  const t = plainText(p.body ?? '');
  return t.length > n ? t.slice(0, n) + '…' : t;
}
