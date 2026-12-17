// Runs after `vite build`: writes static HTML for the main sections in each
// language (dist/<lang>/<section>/index.html), plus sitemap.xml and llms.txt.
// The pages carry real text for search engines and AI crawlers; the app bundle
// loads on top and replaces the content for people.
import { createServer } from "vite";
import fs from "node:fs/promises";
import path from "node:path";

const DIST = path.resolve("dist");
const vite = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
try {
  const { PAGES, SEO_LANGS, SITE, pagesFor, pagePath, renderPage, jsonLd } = await vite.ssrLoadModule("/src/seo/pages.js");
  const template = await fs.readFile(path.join(DIST, "index.html"), "utf8");
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

  const alternates = slug => {
    const langs = SEO_LANGS.filter(l => pagesFor(l).some(p => p.slug === slug));
    const links = langs.map(l => `<link rel="alternate" hreflang="${l === "sr" ? "sr-Latn" : l}" href="${SITE}${pagePath(l, slug)}" />`);
    const xDefault = langs.includes("en") ? "en" : langs[0];
    links.push(`<link rel="alternate" hreflang="x-default" href="${SITE}${pagePath(xDefault, slug)}" />`);
    return links.join("\n    ");
  };

  const build = (lang, page) => {
    const { html, title, description } = renderPage(lang, page);
    const url = SITE + pagePath(lang, page.slug);
    let out = template
      .replace(/<html lang="[^"]*"/, `<html lang="${lang === "sr" ? "sr-Latn" : lang}"`)
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
      .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(description)}" />`)
      .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`)
      .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${esc(title)}" />`)
      .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${esc(description)}" />`)
      .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${esc(title)}" />`)
      .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${esc(description)}" />`)
      .replace("</head>", `    <link rel="canonical" href="${url}" />
    <meta property="og:locale" content="${{ ru: "ru_RU", en: "en_US", sr: "sr_RS" }[lang]}" />
    ${alternates(page.slug)}
    <script type="application/ld+json">${JSON.stringify(jsonLd(lang, page)).replace(/</g, "\\u003c")}</script>
  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
    return out;
  };

  const urls = [];
  for (const lang of SEO_LANGS) {
    for (const page of pagesFor(lang)) {
      const dir = path.join(DIST, lang, page.slug);
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(path.join(dir, "index.html"), build(lang, page));
      urls.push({ lang, page });
    }
  }

  // The root page is the app itself: give it the Russian home content and point
  // search engines to the language versions.
  await fs.writeFile(path.join(DIST, "index.html"), build("ru", PAGES[0])
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${SITE}/" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${SITE}/" />`));

  // sitemap.xml with language alternates
  const today = new Date().toISOString().slice(0, 10);
  const entry = ({ lang, page }) => {
    const langs = SEO_LANGS.filter(l => pagesFor(l).some(p => p.slug === page.slug));
    return `  <url>
    <loc>${SITE}${pagePath(lang, page.slug)}</loc>
    <lastmod>${today}</lastmod>
${langs.map(l => `    <xhtml:link rel="alternate" hreflang="${l === "sr" ? "sr-Latn" : l}" href="${SITE}${pagePath(l, page.slug)}" />`).join("\n")}
  </url>`;
  };
  await fs.writeFile(path.join(DIST, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(entry).join("\n")}
</urlset>
`);

  // llms.txt: a short map of the site for AI assistants (https://llmstxt.org)
  const { tx } = await vite.ssrLoadModule("/src/lib/i18n.jsx");
  const { CONTENT_REVISED } = await vite.ssrLoadModule("/src/data/sources.js");
  const list = lang => pagesFor(lang).map(p => `- [${tx(p.h1, lang)}](${SITE}${pagePath(lang, p.slug)}): ${tx(p.description, lang)}`).join("\n");
  await fs.writeFile(path.join(DIST, "llms.txt"), `# VaxSeal

> Free web app (no sign-up) for people living in Serbia, including foreigners: a personal vaccination and blood donation logbook, plus practical guidance on donating blood in Serbia (requirements, Serbian deferral rules, mobile drives of the Blood Transfusion Institute of Serbia), adult vaccination and where to go. Available in English, Russian and Serbian. Reference information only, not medical advice; the final decision is always the doctor's.

The personal logbook is stored only in the user's browser (localStorage); it is never sent to a server.

## English
${list("en")}

## Русский
${list("ru")}

## Srpski
${list("sr")}

## Sources
- Pravilnik o davaocima krvi, Sl. glasnik RS 6/2019, izmene 54/2026 (blood donor criteria and deferrals): https://pravno-informacioni-sistem.rs/SlGlasnikPortal/reg/viewAct/42d41c3d-702e-4f64-b06e-ceecc9021342
- Red Cross of Serbia, donor criteria: https://ddk.redcross.org.rs/Internal/Kriterijumi
- Batut, immunisation guidance 2026: https://www.batut.org.rs/index.php?content=3157
- Pravilnik o programu imunizacije 2027–2029, Sl. glasnik RS 71/2026 (adult vaccines): https://pravno-informacioni-sistem.rs/eli/rep/sgrs/ministarstva/pravilnik/2026/71/4/reg
- Blood Transfusion Institute of Serbia: https://itks.rs
- Medical background (not Serbian rules): WHO donor selection and vaccine position papers, EDQM Guide to blood components, American Red Cross

Medical texts were revised after a doctor's review on ${CONTENT_REVISED}.
`);

  console.log(`prerendered ${urls.length} pages, sitemap.xml, llms.txt`);
} finally {
  await vite.close();
}
