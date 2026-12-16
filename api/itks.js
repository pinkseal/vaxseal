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

// Collection drives and new points; skips receptions, awards and other news.
const RELEVANT = /(пункт|punkt|акциј|akcij|давањ[аеу] крви|davanj[aeu] krvi|аутобус|autobus|терен|teren)/i;
const LAYOUT = /(menu|header|footer|nav|content|main|wrapper|container|sidebar|slider|modal|logo|search|social|facebook|fb-)/i;
const SKIP = /(пријем|prijem|награ|nagrad|конкурс|konkurs|оглас|oglas|набавк|nabavk)/i;
const DATE = /(\d{1,2})\.\s?(\d{1,2})\.\s?(\d{4})\.?/;
const MONTHS = ["јануар","фебруар","март","април","мај","јун","јул","август","септембар","октобар","новембар","децембар"];
const MONTHS_LAT = ["januar","februar","mart","april","maj","jun","jul","avgust","septembar","oktobar","novembar","decembar"];
const DATE_WORDS = new RegExp(`(\\d{1,2})\\.\\s*(${[...MONTHS, ...MONTHS_LAT].join("|")})[а-яa-z]*\\s+(\\d{4})\\.?`, "i");

function findDate(s) {
  const w = s.match(DATE_WORDS);
  if (w) {
    const name = w[2].toLowerCase();
    const idx = Math.max(MONTHS.indexOf(name), MONTHS_LAT.indexOf(name));
    return { match: w[0], value: `${w[1].padStart(2, "0")}.${String(idx + 1).padStart(2, "0")}.${w[3]}` };
  }
  const d = s.match(DATE);
  return d ? { match: d[0], value: `${d[1].padStart(2, "0")}.${d[2].padStart(2, "0")}.${d[3]}` } : null;
}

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
    if (!title || title.length < 4 || SKIP.test(title) || !RELEVANT.test(title + " " + body.slice(0, 400))) continue;
    const dt = findDate(body);
    const rest = body.replace(title, "").replace(dt ? dt.match : "", "").trim();
    seen.add(id);
    items.push({
      id,
      title,
      date: dt ? dt.value : "",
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
