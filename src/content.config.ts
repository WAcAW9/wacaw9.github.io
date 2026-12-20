import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    // 글 날짜는 수정일이 아니라 여기 적은 값을 써요.
    date: z.coerce.date(),
    description: z.string().optional(),
    // src/data/series.json에 있는 시리즈 키
    series: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
