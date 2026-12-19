import type { APIRoute } from 'astro';
import { sitemapXml } from '@/lib/sitemap';

export const GET: APIRoute = () =>
  new Response(sitemapXml(new Date()), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
