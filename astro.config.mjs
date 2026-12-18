import { defineConfig } from 'astro/config';

const siteUrl = process.env.INK_SITE_URL || 'https://tamil5839.github.io';
const basePath = process.env.INK_BASE_PATH || '/ink';

export default defineConfig({
  site: siteUrl,
  base: basePath,
  output: 'static',
  trailingSlash: 'always',
  markdown: {
    shikiConfig: {
      theme: 'github-dark-dimmed'
    }
  }
});
