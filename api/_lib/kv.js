// Minimal Upstash Redis REST client (no dependencies).
// Works with the env vars that the Vercel Marketplace "Upstash Redis"
// integration creates (KV_REST_API_URL / KV_REST_API_TOKEN) or the
// Upstash-native names (UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN).

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export const kvConfigured = Boolean(URL_ && TOKEN);

async function command(args) {
  const res = await fetch(URL_, {
    method: "POST",
    headers: { authorization: `Bearer ${TOKEN}`, "content-type": "application/json" },
    body: JSON.stringify(args),
  });
  if (!res.ok) throw new Error(`Upstash ${res.status}`);
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data.result;
}

export async function getJSON(key, fallback) {
  const raw = await command(["GET", key]);
  if (raw == null) return fallback;
  try { return JSON.parse(raw); } catch { return fallback; }
}

export async function setJSON(key, value) {
  return command(["SET", key, JSON.stringify(value)]);
}
