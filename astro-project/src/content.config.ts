import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';

const wiki = defineCollection({
    loader: glob({ base: './pages/content', pattern: '**/*.md' }),
})

const sidebar = defineCollection({
    loader: glob({ base: './data', pattern: '**/*.json' }),
})

export const collections = { sidebar, wiki };