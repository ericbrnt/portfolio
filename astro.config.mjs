import { defineConfig } from 'astro/config';

export default defineConfig({
  // Miniatures YouTube : téléchargées et converties en WebP à la compilation.
  image: { domains: ['i.ytimg.com'] },
});
