export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGIN || "").split(",").map(x => x.trim()).filter(Boolean);
    const corsOrigin = allowed.includes(origin) ? origin : "";
    const headers = {
      "Vary": "Origin",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400"
    };
    if (request.method === "OPTIONS") {
      if (!corsOrigin) return new Response("Origin not allowed", { status: 403 });
      return new Response(null, { status: 204, headers: { ...headers, "Access-Control-Allow-Origin": corsOrigin } });
    }
    if (!corsOrigin) return new Response("Origin not allowed", { status: 403 });
    const url = new URL(request.url);
    if (url.pathname !== "/chat/completions" || request.method !== "POST") {
      return new Response("Not found", { status: 404, headers });
    }
    if (!env.OPENROUTER_API_KEY) return json({ error: "Model gateway is not configured." }, 503, corsOrigin, headers);
    const length = Number(request.headers.get("Content-Length") || 0);
    if (length > 120000) return json({ error: "Request too large." }, 413, corsOrigin, headers);
    let body;
    try { body = await request.json(); } catch { return json({ error: "Invalid JSON." }, 400, corsOrigin, headers); }
    if (!Array.isArray(body.messages) || body.messages.length > 40) {
      return json({ error: "Invalid conversation payload." }, 400, corsOrigin, headers);
    }
    const messages = body.messages.map(m => ({
      role: ["system", "user", "assistant"].includes(m.role) ? m.role : "user",
      content: String(m.content || "").slice(0, 16000)
    }));
    const upstream = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + env.OPENROUTER_API_KEY,
        "Content-Type": "application/json",
        "HTTP-Referer": env.APP_ORIGIN || origin,
        "X-Title": "Soulmate AI"
      },
      body: JSON.stringify({
        model: env.MODEL || "openrouter/free",
        messages,
        temperature: Math.min(1.2, Math.max(0, Number(body.temperature ?? 0.8))),
        max_tokens: Math.min(1200, Math.max(64, Number(body.max_tokens ?? 700)))
      })
    });
    const payload = await upstream.text();
    return new Response(payload, {
      status: upstream.status,
      headers: { ...headers, "Access-Control-Allow-Origin": corsOrigin, "Content-Type": "application/json" }
    });
  }
};
function json(data, status, origin, headers) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...headers, "Access-Control-Allow-Origin": origin, "Content-Type": "application/json" }
  });
}