// GET /api/itks → { items: [{ id, title, date, text, url }], fetchedAt }
// Reads the news page of the Blood Transfusion Institute of Serbia
// (https://itks.rs/aktuelno.html) and keeps posts about blood collection
// (mobile drives, new donation points). Cached at the edge for an hour.
// If the page layout changes and nothing is found, it returns an empty list
// and the app falls back to its built-in list.

const SOURCE = "https://itks.rs/aktuelno.html";

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", bdquo: "„", ldquo: "“", rdquo: "”", laquo: "«", raquo: "»" };
function decode(s) {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);
}
const text = html => decode(html.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

const RELEVANT = /(крв|krv|давањ|davanj|пункт|punkt|акциј|akcij|бус|bus)/i;
const LAYOUT = /(menu|header|footer|nav|content|main|wrapper|container|sidebar|slider|modal|logo|search|social|facebook|fb-)/i;
const DATE = /(\d{1,2})\.\s?(\d{1,2})\.\s?(\d{4})\.?/;

function excerpt(s, max = 280) {
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

export function parseItks(rawHtml) {
  const html = rawHtml.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "");
  // Posts are anchored with slug ids such as id="misija-4-usce".
  const anchorRe = /\s(?:id|name)\s*=\s*["']([a-z0-9]+(?:-[a-z0-9]+)+)["']/gi;
  const anchors = [];
  let m;
  while ((m = anchorRe.exec(html))) anchors.push({ id: m[1], pos: m.index });
  const items = [];
  const seen = new Set();
  for (let i = 0; i < anchors.length; i++) {
    const { id, pos } = anchors[i];
    if (seen.has(id) || LAYOUT.test(id)) continue;
    let end = i + 1 < anchors.length ? anchors[i + 1].pos : Math.min(html.length, pos + 20000);
    end = Math.max(pos, html.lastIndexOf("<", end)); // stop before the next anchored tag
    const seg = html.slice(pos, end);
    const heading = seg.match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/i) || seg.match(/<(?:strong|b)[^>]*>([\s\S]*?)<\/(?:strong|b)>/i);
    const title = heading ? text(heading[1]) : "";
    const body = text(seg.replace(/^[^>]*>/, ""));
    if (!title || title.length < 4 || !RELEVANT.test(body)) continue;
    const dm = body.match(DATE);
    const rest = body.replace(title, "").replace(DATE, "").trim();
    seen.add(id);
    items.push({
      id,
      title,
      date: dm ? `${dm[1].padStart(2, "0")}.${dm[2].padStart(2, "0")}.${dm[3]}` : "",
      text: excerpt(rest),
      url: `${SOURCE}#${id}`,
    });
    if (items.length >= 8) break;
  }
  return items;
}

export default async function handler(req, res) {
  res.setHeader("content-type", "application/json; charset=utf-8");
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    const r = await fetch(SOURCE, { signal: ctrl.signal, headers: { "user-agent": "VaxSeal/1.0 (+https://vaxseal.vercel.app)", accept: "text/html" } });
    clearTimeout(timer);
    if (!r.ok) throw new Error(`itks ${r.status}`);
    const items = parseItks(await r.text());
    res.setHeader("cache-control", "public, s-maxage=3600, stale-while-revalidate=86400");
    res.status(200).send(JSON.stringify({ items, fetchedAt: new Date().toISOString(), source: SOURCE }));
  } catch (e) {
    console.error("itks fetch failed", e);
    res.setHeader("cache-control", "public, s-maxage=300");
    res.status(200).send(JSON.stringify({ items: [], error: "unavailable", source: SOURCE }));
  }
}
