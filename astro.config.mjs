import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';
import cloudflarePages from 'astro-adapter-cloudflare-pages';

export default defineConfig({
  site: 'https://denisengai.me',
  adapter: cloudflarePages(),
  integrations: [mdx(), sitemap(), react(), markdoc(), keystatic()],
});
