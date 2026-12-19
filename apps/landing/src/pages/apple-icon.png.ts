import type { APIRoute } from 'astro';
import { renderAppleIcon } from '@/lib/brand-images';

export const GET: APIRoute = async () =>
  new Response(await renderAppleIcon(), { headers: { 'Content-Type': 'image/png' } });
