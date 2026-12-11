import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import { rehypeTableWrapper } from './src/config/rehype-table-wrapper.mjs';

export default defineConfig({
  site: 'https://kissa-ratio.pages.dev',
  output: 'static',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap(),
  ],
  markdown: {
    rehypePlugins: [rehypeTableWrapper],
    shikiConfig: {
      theme: 'github-light',
    },
  },
});
