// Regal Couture: Cloudflare Worker entry point.
// Static pages in /public are served directly by Cloudflare; this only runs for other paths.
import { handleDesign } from './design.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/design') {
      if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
      return handleDesign(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
