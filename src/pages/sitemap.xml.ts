import type { APIRoute } from 'astro';
import { nav } from '../data/site';
import { u } from '../lib/url';

/** Flatten the nav tree into every canonical URL, plus the homepage. */
function collectPaths(): string[] {
  const paths = ['/'];
  for (const node of nav) {
    paths.push(node.href);
    for (const child of node.children ?? []) paths.push(child.href);
  }
  return Array.from(new Set(paths));
}

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://sageselab.github.io');
  const urls = collectPaths()
    .map((p) => `  <url><loc>${new URL(u(p), origin).href}</loc></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
