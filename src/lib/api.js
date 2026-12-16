// Client for the serverless endpoints in /api (recommendations, places, itks).
// Both degrade gracefully: when /api is missing (e.g. `vite dev`) the admin
// panel works in a local, single-browser mode and ITKS falls back to static data.

const LOCAL_KEYS = { recommendations: "vaxseal-admin-local", places: "vaxseal-admin-places-local" };

async function json(res) {
  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("application/json")) throw Object.assign(new Error("no-api"), { code: "no-api" });
  return res.json();
}

function readLocal(kind) {
  try { return JSON.parse(localStorage.getItem(LOCAL_KEYS[kind]) || "[]"); } catch { return []; }
}
function writeLocal(kind, items) {
  try { localStorage.setItem(LOCAL_KEYS[kind], JSON.stringify(items)); } catch { /* ignore */ }
}

// → { items, mode: "server" | "local" | "unconfigured" }
async function fetchList(kind) {
  try {
    const res = await fetch(`/api/${kind}`, { headers: { accept: "application/json" } });
    const data = await json(res);
    if (res.status === 503) return { items: [], mode: "unconfigured" };
    return { items: Array.isArray(data.items) ? data.items : [], mode: "server" };
  } catch (e) {
    return { items: readLocal(kind), mode: "local" };
  }
}
export const fetchRecommendations = () => fetchList("recommendations");
export const fetchPlaceOverrides = () => fetchList("places");

async function post(kind, body, password) {
  const res = await fetch(`/api/${kind}`, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${password}` },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${body.action} failed: ${res.status}`);
  return (await res.json()).items;
}

export async function adminVerify(password, mode) {
  if (mode === "local") return true;
  const res = await fetch("/api/recommendations", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${password}` },
    body: JSON.stringify({ action: "verify" }),
  });
  return res.ok;
}

function saveLocal(kind, item, makeId) {
  const items = readLocal(kind);
  const now = new Date().toISOString();
  const next = item.id && items.some(x => x.id === item.id)
    ? items.map(x => x.id === item.id ? { ...x, ...item, updatedAt: now } : x)
    : [{ ...item, id: item.id || makeId(), createdAt: now, updatedAt: now }, ...items];
  writeLocal(kind, next);
  return next;
}
function deleteLocal(kind, id) {
  const next = readLocal(kind).filter(x => x.id !== id);
  writeLocal(kind, next);
  return next;
}

export const adminSave = (item, password, mode) =>
  mode === "local" ? saveLocal("recommendations", item, () => `loc-${Date.now()}`) : post("recommendations", { action: "upsert", item }, password);
export const adminDelete = (id, password, mode) =>
  mode === "local" ? deleteLocal("recommendations", id) : post("recommendations", { action: "delete", id }, password);
export const adminSavePlace = (item, password, mode) =>
  mode === "local" ? saveLocal("places", item, () => `custom-${Date.now()}`) : post("places", { action: "upsert", item }, password);
export const adminDeletePlace = (id, password, mode) =>
  mode === "local" ? deleteLocal("places", id) : post("places", { action: "delete", id }, password);

// → { items: [{ id, title, date, text, url }], live: boolean }
export async function fetchItks() {
  try {
    const res = await fetch("/api/itks", { headers: { accept: "application/json" } });
    if (!res.ok) throw new Error(String(res.status));
    const data = await json(res);
    if (!Array.isArray(data.items) || data.items.length === 0) throw new Error("empty");
    return { items: data.items, live: true, fetchedAt: data.fetchedAt };
  } catch {
    return { items: [], live: false };
  }
}

// Entries that are still current, for a section and the user's city.
export function activeRecs(items, { category, city } = {}) {
  const today = new Date().toISOString().slice(0, 10);
  return (items || [])
    .filter(r => !category || r.category === category)
    .filter(r => !r.city || !city || r.city === city)
    .filter(r => !r.until || r.until >= today)
    .sort((a, b) => String(b.date || b.createdAt || "").localeCompare(String(a.date || a.createdAt || "")));
}
