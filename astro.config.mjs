import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';

// Keystatic admin is enabled in dev now; production GitHub mode will be
// switched on once the repository, OAuth app and Cloudflare adapter are set.
const isDev = process.argv.includes('dev');

// Sitemap, RSS and canonical/SEO URLs are built from this value.
export default defineConfig({
  site: 'https://denisengai.me',
  integrations: [mdx(), sitemap(), react(), markdoc(), ...(isDev ? [keystatic()] : [])],
});
