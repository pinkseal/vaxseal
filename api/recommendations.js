// GET  /api/recommendations          → { items }            (public)
// POST /api/recommendations          → { items } | { ok }   (admin, Bearer ADMIN_PASSWORD)
//      body: { action: "verify" } | { action: "upsert", item } | { action: "delete", id }
//
// Needs env vars: ADMIN_PASSWORD and an Upstash Redis store (see api/_lib/kv.js).

import { kvConfigured } from "./_lib/kv.js";
import { listEndpoint, SOURCES, str, date, url, num, i18n, uuid } from "./_lib/admin.js";

const CATEGORIES = ["donation", "vaccination", "mobile"];

function clean(input, existing) {
  return {
    id: existing?.id || uuid(),
    category: CATEGORIES.includes(input.category) ? input.category : "donation",
    source: SOURCES.includes(input.source) ? input.source : "other",
    sourceName: str(input.sourceName, 120),
    city: str(input.city, 40),
    title: i18n(input.title, 200),
    text: i18n(input.text, 3000),
    link: url(input.link),
    date: date(input.date),
    until: date(input.until),
    place: str(input.place, 200),
    lat: num(input.lat, 90),
    lng: num(input.lng, 180),
    createdAt: existing?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export default function handler(req, res) {
  return listEndpoint(req, res, { key: "vaxseal:recommendations", clean, label: "recommendations", configured: kvConfigured });
}
