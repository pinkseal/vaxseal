// Client for the two serverless endpoints in /api.
// Both degrade gracefully: when /api is missing (e.g. `vite dev`) the admin
// panel works in a local, single-browser mode and ITKS falls back to static data.

const LOCAL_KEY = "vaxseal-admin-local";

async function json(res) {
  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("application/json")) throw Object.assign(new Error("no-api"), { code: "no-api" });
  return res.json();
}

function readLocal() {
  try { return JSON.parse(localStorage.getItem(LOCAL_KEY) || "[]"); } catch { return []; }
}
function writeLocal(items) {
  try { localStorage.setItem(LOCAL_KEY, JSON.stringify(items)); } catch { /* ignore */ }
}

// → { items, mode: "server" | "local" | "unconfigured" }
export async function fetchRecommendations() {
  try {
    const res = await fetch("/api/recommendations", { headers: { accept: "application/json" } });
    const data = await json(res);
    if (res.status === 503) return { items: [], mode: "unconfigured" };
    return { items: Array.isArray(data.items) ? data.items : [], mode: "server" };
  } catch (e) {
    return { items: readLocal(), mode: "local" };
  }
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

export async function adminSave(item, password, mode) {
  if (mode === "local") {
    const items = readLocal();
    const next = item.id && items.some(x => x.id === item.id)
      ? items.map(x => x.id === item.id ? { ...x, ...item, updatedAt: new Date().toISOString() } : x)
      : [{ ...item, id: item.id || `loc-${Date.now()}`, createdAt: new Date().toISOString() }, ...items];
    writeLocal(next);
    return next;
  }
  const res = await fetch("/api/recommendations", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${password}` },
    body: JSON.stringify({ action: "upsert", item }),
  });
  if (!res.ok) throw new Error(`save failed: ${res.status}`);
  return (await res.json()).items;
}

export async function adminDelete(id, password, mode) {
  if (mode === "local") {
    const next = readLocal().filter(x => x.id !== id);
    writeLocal(next);
    return next;
  }
  const res = await fetch("/api/recommendations", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${password}` },
    body: JSON.stringify({ action: "delete", id }),
  });
  if (!res.ok) throw new Error(`delete failed: ${res.status}`);
  return (await res.json()).items;
}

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
