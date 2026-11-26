import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import sanity from '@sanity/astro';
import react from '@astrojs/react';

const env = loadEnv(process.env.NODE_ENV || 'production', process.cwd(), '');
const projectId = env.PUBLIC_SANITY_PROJECT_ID;
const dataset = env.PUBLIC_SANITY_DATASET || 'production';

// The public address of the site. Set SITE_URL once you have your own domain.
// Until then Vercel's own address is used.
const site =
  env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined);

// Without a Sanity project ID the site still builds, with the placeholder content
// from the design. The CMS at /studio appears once the ID is set.
const integrations = [];
if (projectId) {
  integrations.push(
    sanity({
      projectId,
      dataset,
      useCdn: false,
      apiVersion: '2025-01-01',
      studioBasePath: '/studio',
    }),
    react(),
  );
}

export default defineConfig({
  site,
  output: 'static',
  integrations,
});
