import type { APIRoute } from 'astro';
import { getCaseStudies } from '../lib/sanity';

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://example.com');
  const cases = (await getCaseStudies()).filter((p) => p.status === 'live' && p.slug);
  const paths = ['/', '/about', '/contact', ...cases.map((p) => `/work/${p.slug}`)];
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => `  <url><loc>${new URL(p, base).href}</loc></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
