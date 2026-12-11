import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import { rehypeTableWrapper } from './src/config/rehype-table-wrapper.mjs';
import { rehypeCallout } from './src/config/rehype-callout.mjs';

export default defineConfig({
  site: 'https://kissa-brewing-guide.pages.dev',
  output: 'static',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      // サンクスページは検索結果に出す必要がない（noindex）。
      filter: (page) => !page.includes('/contact/thanks'),
    }),
  ],
  markdown: {
    rehypePlugins: [rehypeTableWrapper, rehypeCallout],
    shikiConfig: {
      theme: 'github-light',
    },
  },
});
