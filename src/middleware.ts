import { defineMiddleware } from 'astro:middleware';

/** The free edition is taken down for now (owner, 2026-12-30). oupos.app and old links still lead to these. */
const TAKEN_DOWN = /^\/article\/(installation|quick-start)\/?$/;

export const onRequest = defineMiddleware(async (context, next) => {
  if (TAKEN_DOWN.test(context.url.pathname)) return context.redirect('/article/welcome', 302);

  const response = await next();
  const { pathname } = context.url;

  if (context.request.method !== 'GET' || pathname.startsWith('/api/')) return response;

  const contentType = response.headers.get('Content-Type') || '';
  if (contentType.includes('text/html')) {
    // HTML must always be revalidated: it references hashed bundles in /_helio/
    // that are deleted on every deploy. Letting browsers reuse stale HTML
    // (the old `max-age=60, stale-while-revalidate=300`) made pages load
    // JS chunks that no longer exist → the article island failed to hydrate.
    response.headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
  }
  // Non-HTML routes (sitemap.xml, robots.txt, *.txt) keep their own Cache-Control.

  return response;
});
