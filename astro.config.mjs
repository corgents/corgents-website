// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://corgents.com',
  trailingSlash: 'ignore',
  markdown: {
    // Colours come from --astro-code-* tokens in src/styles/global.css,
    // so code blocks follow the site theme.
    shikiConfig: { theme: 'css-variables', wrap: false },
  },
});
