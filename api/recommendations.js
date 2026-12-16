// GET  /api/recommendations          → { items }            (public)
// POST /api/recommendations          → { items } | { ok }   (admin, Bearer ADMIN_PASSWORD)
//      body: { action: "verify" } | { action: "upsert", item } | { action: "delete", id }
//
// Needs env vars: ADMIN_PASSWORD and an Upstash Redis store (see api/_lib/kv.js).

import crypto from "node:crypto";
import { kvConfigured, getJSON, setJSON } from "./_lib/kv.js";

const KEY = "vaxseal:recommendations";
const MAX_ITEMS = 300;
const CATEGORIES = ["donation", "vaccination", "mobile"];
const SOURCES = ["redcross", "itks", "domzdravlja", "institute", "other"];
const LANGS = ["ru", "en", "sr"];

function isAdmin(req) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  const header = req.headers.authorization || "";
  const given = header.startsWith("Bearer ") ? header.slice(7) : "";
  const a = crypto.createHash("sha256").update(given).digest();
  const b = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const date = v => (/^\d{4}-\d{2}-\d{2}$/.test(v || "") ? v : "");
const url = v => { const s = str(v, 500); return /^https?:\/\//i.test(s) ? s : ""; };
const num = (v, lim) => (typeof v === "number" && Number.isFinite(v) && Math.abs(v) <= lim ? v : undefined);

function clean(input, existing) {
  const out = {
    id: existing?.id || crypto.randomUUID(),
    category: CATEGORIES.includes(input.category) ? input.category : "donation",
    source: SOURCES.includes(input.source) ? input.source : "other",
    sourceName: str(input.sourceName, 120),
    city: str(input.city, 40),
    title: {}, text: {},
    link: url(input.link),
    date: date(input.date),
    until: date(input.until),
    place: str(input.place, 200),
    lat: num(input.lat, 90),
    lng: num(input.lng, 180),
    createdAt: existing?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  for (const l of LANGS) {
    out.title[l] = str(input.title?.[l], 200);
    out.text[l] = str(input.text?.[l], 3000);
  }
  return out;
}

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") { try { return JSON.parse(req.body); } catch { return {}; } }
  return {};
}

export default async function handler(req, res) {
  res.setHeader("content-type", "application/json; charset=utf-8");

  if (!kvConfigured || !process.env.ADMIN_PASSWORD) {
    res.status(503).send(JSON.stringify({ error: "not_configured", items: [] }));
    return;
  }

  try {
    if (req.method === "GET") {
      const items = await getJSON(KEY, []);
      res.setHeader("cache-control", "public, s-maxage=30, stale-while-revalidate=300");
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

    let items = await getJSON(KEY, []);
    if (body.action === "upsert" && body.item && typeof body.item === "object") {
      const existing = items.find(x => x.id === body.item.id);
      const item = clean(body.item, existing);
      items = existing ? items.map(x => (x.id === item.id ? item : x)) : [item, ...items].slice(0, MAX_ITEMS);
    } else if (body.action === "delete" && typeof body.id === "string") {
      items = items.filter(x => x.id !== body.id);
    } else {
      res.status(400).send(JSON.stringify({ error: "bad_request" }));
      return;
    }
    await setJSON(KEY, items);
    res.status(200).send(JSON.stringify({ items }));
  } catch (e) {
    console.error("recommendations error", e);
    res.status(500).send(JSON.stringify({ error: "server_error" }));
  }
}
