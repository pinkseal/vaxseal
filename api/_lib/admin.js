// Shared helpers for the admin endpoints.
import crypto from "node:crypto";
import { getJSON, setJSON } from "./kv.js";

export function isAdmin(req) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  const header = req.headers.authorization || "";
  const given = header.startsWith("Bearer ") ? header.slice(7) : "";
  const a = crypto.createHash("sha256").update(given).digest();
  const b = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

export async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") { try { return JSON.parse(req.body); } catch { return {}; } }
  return {};
}

export const LANGS = ["ru", "en", "sr"];
export const SOURCES = ["redcross", "itks", "domzdravlja", "institute", "doctor", "partner", "other"];
export const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
export const date = v => (/^\d{4}-\d{2}-\d{2}$/.test(v || "") ? v : "");
export const url = v => { const s = str(v, 500); return /^https?:\/\//i.test(s) ? s : ""; };
export const num = (v, lim) => (typeof v === "number" && Number.isFinite(v) && Math.abs(v) <= lim ? v : undefined);
export const i18n = (v, max) => Object.fromEntries(LANGS.map(l => [l, str(v?.[l], max)]));
export const uuid = () => crypto.randomUUID();

// Runs a JSON-list admin endpoint: public GET, password-protected POST with
// { action: "verify" | "upsert" | "delete" }.
export async function listEndpoint(req, res, { key, clean, max = 300, cacheSeconds = 30, label, configured }) {
  res.setHeader("content-type", "application/json; charset=utf-8");
  if (!configured || !process.env.ADMIN_PASSWORD) {
    res.status(503).send(JSON.stringify({ error: "not_configured", items: [] }));
    return;
  }
  try {
    if (req.method === "GET") {
      const items = await getJSON(key, []);
      res.setHeader("cache-control", `public, s-maxage=${cacheSeconds}, stale-while-revalidate=300`);
      res.status(200).send(JSON.stringify({ items }));
      return;
    }
    if (req.method !== "POST") {
      res.setHeader("allow", "GET, POST");
      res.status(405).send(JSON.stringify({ error: "method_not_allowed" }));
      return;
    }
    res.setHeader("cache-control", "no-store");
    if (!isAdmin(req)) {
      res.status(401).send(JSON.stringify({ error: "unauthorized" }));
      return;
    }
    const body = await readBody(req);
    if (body.action === "verify") {
      res.status(200).send(JSON.stringify({ ok: true }));
      return;
    }
    let items = await getJSON(key, []);
    if (body.action === "upsert" && body.item && typeof body.item === "object") {
      const existing = items.find(x => x.id === body.item.id);
      const item = clean(body.item, existing);
      if (!item) { res.status(400).send(JSON.stringify({ error: "bad_request" })); return; }
      items = items.some(x => x.id === item.id) ? items.map(x => (x.id === item.id ? item : x)) : [item, ...items].slice(0, max);
    } else if (body.action === "delete" && typeof body.id === "string") {
      items = items.filter(x => x.id !== body.id);
    } else {
      res.status(400).send(JSON.stringify({ error: "bad_request" }));
      return;
    }
    await setJSON(key, items);
    res.status(200).send(JSON.stringify({ items }));
  } catch (e) {
    console.error(`${label} error`, e);
    res.status(500).send(JSON.stringify({ error: "server_error" }));
  }
}
