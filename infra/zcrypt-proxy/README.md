# bondcheck.zcrypt.cloud proxy

Serves BondCheck on a zcrypt.cloud subdomain while the app runs in its own Cloudflare account.

```
visitor -> bondcheck.zcrypt.cloud (zcrypt account: this Worker, edge cache)
        -> bondcheck.<sub>.workers.dev (BondCheck account: the Next.js app)
```

Why a proxy: a subdomain can only be attached to a Worker in the account that owns the zone, and
a proxied CNAME to another account's hostname is refused (Cloudflare error 1014).

Cost: every visit is one request on each account's Workers allowance (100,000 a day free each).
Anonymous pages the app marks `public, s-maxage=...` are served from this Worker's cache, so they
do not reach the BondCheck account at all.

## Set up (once)

1. Deploy the app in the BondCheck account and note its workers.dev URL.
2. Put that URL in `vars.ORIGIN` in `wrangler.jsonc`.
3. Pick a long random secret and set it in both places:
   - here: `CLOUDFLARE_API_TOKEN=<zcrypt token> CLOUDFLARE_ACCOUNT_ID=<zcrypt account> bunx wrangler secret put PROXY_KEY`
   - the app: secret `PROXY_KEY` with the same value
4. Deploy here with the zcrypt account's token: `bunx wrangler deploy`. Wrangler creates the
   `bondcheck.zcrypt.cloud` DNS record and certificate itself (custom domain route).
5. Set the app's `APP_BASE_URL` to `https://bondcheck.zcrypt.cloud`.

The app must reject requests without the right `x-proxy-key` (redirect to the public host), so the
workers.dev copy is never indexed as a duplicate site.
