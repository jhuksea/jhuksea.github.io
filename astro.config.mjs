import { defineConfig } from 'astro/config';

// jhuksea.github.io is a GitHub user site, so it is served from the root URL
// and needs no `base` path.
export default defineConfig({
  site: 'https://jhuksea.github.io',
});
