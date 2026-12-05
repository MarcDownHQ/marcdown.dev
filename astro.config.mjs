import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://marcdown.dev',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
