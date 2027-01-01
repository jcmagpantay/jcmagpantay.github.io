import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// The deploy workflow sets SITE_URL and BASE_PATH from the repository's Pages
// settings, so both <user>.github.io and project repositories work unedited.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  // Keep normal HTML whitespace between inline elements in prose.
  compressHTML: true,
  integrations: [mdx()],
  markdown: {
    // remark/rehype pipeline, needed for remark-math and rehype-katex.
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
    // Token colors are mapped to the site palette in global.css.
    shikiConfig: { theme: 'css-variables' },
  },
});
