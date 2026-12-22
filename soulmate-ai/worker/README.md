# Secure model gateway (Cloudflare Worker)

This optional gateway keeps your OpenRouter API key on the server instead of in browser local storage. Cloudflare Workers has a free plan with request limits; provider free-model limits also apply.

## Deploy

1. Create a free Cloudflare account and install Wrangler: `npm install -g wrangler`.
2. From this folder, run `wrangler login`.
3. Set the allowed app origin (exact origin only):
   `wrangler secret put ALLOWED_ORIGIN` is not used for non-secret values; instead set it in `wrangler.toml` under `[vars]`, or with `wrangler secret` only if you intentionally want it hidden.
4. Set your OpenRouter key: `wrangler secret put OPENROUTER_API_KEY`.
5. Deploy: `wrangler deploy`.
6. In Soulmate AI Settings, use the deployed Worker URL with `/v1` omitted, and model `openrouter/free`. The app adds `/chat/completions`.

For this Worker, add `ALLOWED_ORIGIN = "https://YOUR-USERNAME.github.io"` and `APP_ORIGIN` under `[vars]` before deploying. Do not use `*` for the allowed origin.

## Important

- OpenRouter free models are rate-limited and availability changes. They are not an unlimited guaranteed service.
- Never commit API keys to Git.
- This is a minimal proxy. For a public multi-user deployment, add per-user authentication and durable rate limiting before inviting other users.
- If you want fully local inference, use Ollama directly on a trusted network; do not expose its unauthenticated local API to the public internet.
