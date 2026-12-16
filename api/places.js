// Admin corrections for the places on the map and in the lists
// (opening hours, address, phone, notes), plus places added by the admin.
//
// GET  /api/places   → { items }   (public)
// POST /api/places   → { items }   (admin, Bearer ADMIN_PASSWORD)
//      body: { action: "upsert", item } | { action: "delete", id }
//
// An item whose id matches a built-in place (src/data/places.js) replaces that
// place's fields; `hidden: true` removes it from the app. Other ids are new places.

import { kvConfigured } from "./_lib/kv.js";
import { listEndpoint, SOURCES, str, url, num, i18n, uuid } from "./_lib/admin.js";

const KINDS = ["donation", "vaccination", "mobile"];

function clean(input, existing) {
  const id = str(input.id, 80).replace(/[^a-z0-9_-]/gi, "") || existing?.id || `custom-${uuid()}`;
  const name = i18n(input.name, 200);
  if (!Object.values(name).some(Boolean) && !input.hidden) return null;
  return {
    id,
    hidden: input.hidden === true,
    kind: KINDS.includes(input.kind) ? input.kind : "donation",
    city: str(input.city, 40),
    name,
    address: str(input.address, 200),
    hours: i18n(input.hours, 300),
    note: i18n(input.note, 1500),
    phone: str(input.phone, 40),
    url: url(input.url),
    mapsQuery: str(input.mapsQuery, 200),
    lat: num(input.lat, 90),
    lng: num(input.lng, 180),
    source: SOURCES.includes(input.source) ? input.source : "other",
    sourceName: str(input.sourceName, 120),
    createdAt: existing?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export default function handler(req, res) {
  return listEndpoint(req, res, { key: "vaxseal:places", clean, max: 500, label: "places", configured: kvConfigured });
}
