# Secure model gateway (Cloudflare Worker)

This optional gateway keeps your OpenRouter API key on the server instead of in browser local storage. Cloudflare Workers has a free plan with daily request and CPU limits; OpenRouter free models also have provider-side rate limits.

## Deploy

1. Create a Cloudflare account and install Wrangler: `npm install -g wrangler`.
2. From this directory, run `wrangler login`.
3. Edit `wrangler.toml` and set `ALLOWED_ORIGIN` to the exact hosted app origin, for example `https://remynopse-del.github.io`. Also set `APP_ORIGIN` to that origin.
4. Set the provider key as a secret: `wrangler secret put OPENROUTER_API_KEY`.
5. Deploy: `wrangler deploy`.
6. In Soulmate AI Settings, set the API base URL to the deployed Worker URL (for example `https://soulmate-ai-gateway.YOUR-SUBDOMAIN.workers.dev`), leave API key blank, and use model `openrouter/free`.

## Security notes

- The Worker accepts only the exact origin(s) listed in `ALLOWED_ORIGIN`; never use `*`.
- The provider key is a Worker secret and is not sent to the browser.
- Free-model limits and availability can change. This does not guarantee unlimited free inference.
- This is a minimal single-app proxy. For a public multi-user launch, add authentication, abuse protection and durable per-user rate limiting.
- Do not expose a local Ollama endpoint to the public internet without authentication.
