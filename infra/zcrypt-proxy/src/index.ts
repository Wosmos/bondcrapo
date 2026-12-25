/**
 * bondcheck.zcrypt.cloud -> the BondCheck Worker in its own Cloudflare account.
 * zcrypt.cloud's DNS lives in the zcrypt account, and Cloudflare will not route a subdomain to a
 * Worker in another account (a cross-account CNAME fails with error 1014), so this Worker forwards.
 */
interface Env {
  /** e.g. https://bondcheck.<account-subdomain>.workers.dev */
  ORIGIN: string;
  /** Shared secret; the app answers only requests that carry it (keeps workers.dev out of search results). */
  PROXY_KEY: string;
}

const HOP_BY_HOP = ["connection", "keep-alive", "transfer-encoding", "upgrade", "host"];

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const origin = new URL(env.ORIGIN);
    const target = new URL(url.pathname + url.search, origin);

    // Only anonymous GETs are shared from the edge cache; anything personal goes straight through.
    const cacheable = request.method === "GET" && !request.headers.has("authorization") && !request.headers.has("cookie");
    const cache = caches.default;
    if (cacheable) {
      const hit = await cache.match(request);
      if (hit) return hit;
    }

    const headers = new Headers(request.headers);
    for (const h of HOP_BY_HOP) headers.delete(h);
    headers.set("x-forwarded-host", url.host);
    headers.set("x-forwarded-proto", "https");
    headers.set("x-proxy-key", env.PROXY_KEY);

    const upstream = await fetch(target, { method: request.method, headers, body: request.body, redirect: "manual" });
    const response = new Response(upstream.body, upstream);

    // Redirects must point at the public host, never at workers.dev.
    const location = response.headers.get("location");
    if (location) {
      const to = new URL(location, target);
      if (to.host === origin.host) {
        to.protocol = "https:";
        to.host = url.host;
        response.headers.set("location", to.toString());
      }
    }

    // Store only what the app itself marks as publicly cacheable (s-maxage); never per-user answers.
    const cc = response.headers.get("cache-control") ?? "";
    if (cacheable && response.status === 200 && /\bpublic\b/.test(cc) && /s-maxage=\d+/.test(cc) && !response.headers.has("set-cookie")) {
      ctx.waitUntil(cache.put(request, response.clone()));
    }
    return response;
  },
} satisfies ExportedHandler<Env>;
