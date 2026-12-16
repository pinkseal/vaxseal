// Static, crawlable versions of the main sections, rendered at build time
// (scripts/prerender.mjs). Search engines and AI crawlers that don't run
// JavaScript read these; people get the app, which replaces this content.
import { tx } from "../lib/i18n.jsx";
import {
  donationIntro, eligibility, howToSteps, beforeTips, afterTips, permanentDeferrals, temporaryDeferrals,
  deferralNote, RULES_SOURCE, components, componentsIntro, apheresis, processSteps, recoveryNote,
} from "../data/donation.js";
import { donationImmigrants, vaccinationImmigrants } from "../data/immigrants.js";
import { adultBoosters, adultNoRecordsText, ADULT_SOURCE } from "../data/adultBoosters.js";
import { vaxAndDonation } from "../data/vaccines.js";
import { PLACES, CITIES, cityName } from "../data/places.js";
import { UI } from "../data/ui.js";

export const SITE = "https://vaxseal.vercel.app";
export const SEO_LANGS = ["ru", "en", "sr"];
const T = (ru, en, sr) => ({ ru, en, sr });

const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ul = items => `<ul>${items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>`;
const t = (key, lang) => tx(UI[key], lang);

// slug "" is the language home page. `langs` limits a page to some languages.
export const PAGES = [
  {
    slug: "",
    title: T("VaxSeal — журнал прививок и донорства крови в Сербии", "VaxSeal — vaccination and blood donation logbook for Serbia", "VaxSeal — dnevnik vakcina i davanja krvi u Srbiji"),
    h1: T("Журнал прививок и донорства в Сербии", "Vaccination and blood donation logbook for Serbia", "Dnevnik vakcina i davanja krvi u Srbiji"),
    description: T(
      "Бесплатное приложение без регистрации: где и как сдать кровь в Сербии, медотводы, мобильные пункты, прививки для взрослых, информация для иностранцев.",
      "Free app, no sign-up: where and how to donate blood in Serbia, deferral rules, mobile drives, adult vaccines and guidance for foreigners.",
      "Besplatna aplikacija bez registracije: gde i kako dati krv u Srbiji, razlozi za odbijanje, mobilne akcije i vakcine za odrasle.",
    ),
  },
  {
    slug: "donation",
    title: T("Как стать донором крови в Сербии — VaxSeal", "How to donate blood in Serbia — VaxSeal", "Kako postati davalac krvi u Srbiji — VaxSeal"),
    h1: T("Как стать донором крови в Сербии", "How to donate blood in Serbia", "Kako postati davalac krvi u Srbiji"),
    description: T(
      "Порядок сдачи крови в Сербии: требования к донору, документы, подготовка, что делать после донации и где сдать кровь в Белграде, Нови-Саде и Нише.",
      "Donating blood in Serbia step by step: donor requirements, documents, preparation, aftercare and where to donate in Belgrade, Novi Sad and Niš.",
      "Davanje krvi u Srbiji korak po korak: uslovi, dokumenta, priprema, posle davanja i gde dati krv u Beogradu, Novom Sadu i Nišu.",
    ),
  },
  {
    slug: "deferrals",
    title: T("Медотводы от донорства крови в Сербии — VaxSeal", "Blood donation deferrals in Serbia — VaxSeal", "Razlozi za odbijanje davalaca krvi u Srbiji — VaxSeal"),
    h1: T("Медотводы от донорства крови в Сербии", "Blood donation deferrals in Serbia", "Razlozi za odbijanje davalaca krvi u Srbiji"),
    description: T(
      "Постоянные и временные противопоказания к сдаче крови по сербскому Правилнику (Сл. гласник РС 89/2012): болезни, прививки, татуировки, операции.",
      "Permanent and temporary deferrals for blood donors under the Serbian rulebook (Official Gazette 89/2012): illnesses, vaccines, tattoos, surgery.",
      "Trajni i privremeni razlozi za odbijanje davalaca krvi po Pravilniku (Sl. glasnik RS 89/2012): bolesti, vakcine, tetovaže, operacije.",
    ),
  },
  {
    slug: "blood",
    title: T("Компоненты крови и процедура донации — VaxSeal", "Blood components and the donation procedure — VaxSeal", "Komponente krvi i postupak davanja — VaxSeal"),
    h1: T("Компоненты крови и процедура сдачи", "Blood components and the donation procedure", "Komponente krvi i postupak davanja"),
    description: T(
      "Эритроциты, плазма и тромбоциты: кому они нужны и сколько хранятся. Как проходит сдача крови и аферез в Сербии.",
      "Red cells, plasma and platelets: who needs them and how long they keep. What happens during whole-blood donation and apheresis in Serbia.",
      "Eritrociti, plazma i trombociti: kome su potrebni i koliko traju. Kako izgleda davanje krvi i afereza u Srbiji.",
    ),
  },
  {
    slug: "vaccines",
    title: T("Ревакцинация взрослых в Сербии — VaxSeal", "Adult vaccine boosters in Serbia — VaxSeal", "Revakcinacija odraslih u Srbiji — VaxSeal"),
    h1: T("Какие прививки взрослым нужно повторить", "Vaccines adults should repeat or catch up on", "Koje vakcine odrasli treba da ponove"),
    description: T(
      "Столбняк и дифтерия, коклюш, корь, гепатит B, грипп, пневмококк, ветрянка, ВПЧ: схемы для взрослых по сербскому Правилнику 2023 и где привиться.",
      "Tetanus and diphtheria, pertussis, measles, hepatitis B, flu, pneumococcus, chickenpox and HPV: adult schedules under the 2023 Serbian rulebook and where to get vaccinated.",
      "Tetanus i difterija, veliki kašalj, male boginje, hepatitis B, grip, pneumokok, ovčije boginje i HPV: šeme za odrasle po Pravilniku 2023 i gde se vakcinisati.",
    ),
  },
  {
    slug: "foreigners",
    langs: ["ru", "en"],
    title: T("Донорство и прививки для иностранцев в Сербии — VaxSeal", "Blood donation and vaccines for foreigners in Serbia — VaxSeal", ""),
    h1: T("Донорство и прививки для иностранцев в Сербии", "Blood donation and vaccines for foreigners in Serbia", ""),
    description: T(
      "Можно ли сдать кровь и привиться в Сербии с ВНЖ и без него, какие нужны документы и что говорить на сербском.",
      "Can you donate blood or get vaccinated in Serbia with or without a residence permit, which documents you need and what to say.",
      "",
    ),
  },
  {
    slug: "places",
    title: T("Где сдать кровь и привиться в Сербии — VaxSeal", "Where to donate blood and get vaccinated in Serbia — VaxSeal", "Gde dati krv i vakcinisati se u Srbiji — VaxSeal"),
    h1: T("Пункты сдачи крови и вакцинации", "Blood donation and vaccination sites", "Punktovi za davanje krvi i vakcinaciju"),
    description: T(
      "Адреса, телефоны и часы работы центров переливания крови и пунктов вакцинации в Белграде, Нови-Саде и Нише.",
      "Addresses, phone numbers and opening hours of blood transfusion centres and vaccination sites in Belgrade, Novi Sad and Niš.",
      "Adrese, telefoni i radno vreme centara za transfuziju krvi i punktova za vakcinaciju u Beogradu, Novom Sadu i Nišu.",
    ),
  },
];

export const pagesFor = lang => PAGES.filter(p => !p.langs || p.langs.includes(lang));
export const pagePath = (lang, slug) => `/${lang}/${slug ? `${slug}/` : ""}`;

const NAV = {
  donation: T("Как стать донором", "How to donate", "Kako dati krv"),
  deferrals: T("Медотводы", "Deferrals", "Odbijanja"),
  blood: T("Компоненты и процедура", "Components & procedure", "Komponente i postupak"),
  vaccines: T("Ревакцинация взрослых", "Adult boosters", "Revakcinacija odraslih"),
  foreigners: T("Иностранцам", "For foreigners", ""),
  places: T("Пункты", "Places", "Punktovi"),
};
const OPEN_APP = T("Открыть приложение", "Open the app", "Otvori aplikaciju");
const SOURCE = T("Источник", "Source", "Izvor");

function sectionDonation(lang) {
  const where = PLACES.filter(p => p.kind === "donation" || p.kind === "mobile");
  return `
<p>${esc(tx(donationIntro, lang))}</p>
<h2>${esc(t("stepsTitle", lang))}</h2>
<ol>${howToSteps.map(s => `<li><strong>${esc(tx(s.title, lang))}.</strong> ${esc(tx(s.text, lang))}</li>`).join("")}</ol>
<h2>${esc(t("eligibilityTitle", lang))}</h2>
<dl>${eligibility.map(r => `<dt>${esc(tx(r.k, lang))}</dt><dd>${esc(tx(r.v, lang))}</dd>`).join("")}</dl>
<h2>${esc(t("beforeTitle", lang))}</h2>${ul(beforeTips.map(x => tx(x, lang)))}
<h2>${esc(t("afterTitle", lang))}</h2>${ul(afterTips.map(x => tx(x, lang)))}
<h2>${esc(t("whereDonate", lang))}</h2>${placesList(where, lang)}`;
}

function sectionDeferrals(lang) {
  return `
<p>${esc(t("deferralsIntro", lang))}</p>
<h2>${esc(t("temporaryTitle", lang))}</h2>
<ul>${temporaryDeferrals.map(r => `<li>${esc(tx(r.what, lang))}: ${esc(tx(r.period, lang))}</li>`).join("")}</ul>
<h2>${esc(t("permanentTitle", lang))}</h2>${ul(permanentDeferrals.map(x => tx(x, lang)))}
<h2>${esc(tx(vaxAndDonation.title, lang))}</h2><p>${esc(tx(vaxAndDonation.text, lang))}</p>
<p>${esc(tx(deferralNote, lang))}</p>
<p>${esc(tx(SOURCE, lang))}: ${esc(tx(RULES_SOURCE, lang))}</p>`;
}

function sectionBlood(lang) {
  return `
<h2>${esc(t("componentsTitle", lang))}</h2>
<p>${esc(tx(componentsIntro, lang))}</p>
${components.map(c => `<h3>${esc(tx(c.name, lang))}</h3><p>${esc(t("storage", lang))}: ${esc(tx(c.store, lang))}. ${esc(t("usedFor", lang))}: ${esc(tx(c.use, lang))}</p>`).join("")}
<h2>${esc(t("processTitle", lang))}</h2>
<ol>${processSteps.map(s => `<li><strong>${esc(tx(s.t, lang))}</strong>${s.m ? ` (${esc(s.m)})` : ""}: ${esc(tx(s.x, lang))}</li>`).join("")}</ol>
<p>${esc(tx(recoveryNote, lang))}</p>
<h2>${esc(t("apheresisTitle", lang))}</h2><p>${esc(tx(apheresis, lang))}</p>`;
}

function sectionVaccines(lang) {
  const where = PLACES.filter(p => p.kind === "vaccination");
  return `
<p>${esc(t("adultIntro", lang))}</p>
${adultBoosters.map(b => `<h2>${esc(tx(b.name, lang))}</h2>
<p><strong>${esc(t("adultWho", lang))}:</strong> ${esc(tx(b.who, lang))}</p>
<p><strong>${esc(t("adultSchedule", lang))}:</strong> ${esc(tx(b.schedule, lang))}</p>
<p><strong>${esc(t("adultWhy", lang))}:</strong> ${esc(tx(b.why, lang))}</p>`).join("")}
<h2>${esc(t("adultNoRecords", lang))}</h2><p>${esc(tx(adultNoRecordsText, lang))}</p>
<p>${esc(tx(SOURCE, lang))}: ${esc(tx(ADULT_SOURCE, lang))}</p>
<h2>${esc(t("whereTitle", lang))}</h2>${placesList(where, lang)}`;
}

function immigrantBlock(data, lang, heading) {
  const tabs = [data.withPermit, data.permitNoInsurance, data.withoutPermit].filter(Boolean);
  return `<h2>${esc(heading)}</h2>
${tabs.map(tab => `<h3>${esc(tx(tab.label, lang))}</h3>${ul(tab.items.map(x => tx(x, lang)))}`).join("")}
${data.documents ? `<h3>${esc(tx(data.documents.label, lang))}</h3>${ul(data.documents.items.map(x => tx(x, lang)))}` : ""}
${data.note ? `<p>${esc(tx(data.note, lang))}</p>` : ""}`;
}

function sectionForeigners(lang) {
  return immigrantBlock(donationImmigrants, lang, t("donationTitle", lang)) + immigrantBlock(vaccinationImmigrants, lang, t("vaxTitle", lang));
}

function placesList(list, lang) {
  return CITIES.map(c => {
    const here = list.filter(p => p.city === c.id);
    if (!here.length) return "";
    return `<h3>${esc(cityName(c.id, lang))}</h3><ul>${here.map(p => `<li><strong>${esc(tx(p.name, lang))}</strong>${p.address ? `, ${esc(p.address)}` : ""}${p.hours ? `. ${esc(tx(p.hours, lang))}` : ""}${p.phone ? `. ${esc(p.phone)}` : ""}${p.note ? `. ${esc(tx(p.note, lang))}` : ""}</li>`).join("")}</ul>`;
  }).join("");
}

function sectionPlaces(lang) {
  return `<h2>${esc(t("kindDonation", lang))}</h2>${placesList(PLACES.filter(p => p.kind !== "vaccination"), lang)}
<h2>${esc(t("kindVaccination", lang))}</h2>${placesList(PLACES.filter(p => p.kind === "vaccination"), lang)}`;
}

function sectionHome(lang) {
  return `<p>${esc(t("welcomeLine1", lang))}</p>
<ul>${pagesFor(lang).filter(p => p.slug).map(p => `<li><a href="${pagePath(lang, p.slug)}">${esc(tx(p.h1, lang))}</a>: ${esc(tx(p.description, lang))}</li>`).join("")}</ul>
<p>${esc(t("noSignup", lang))}</p>`;
}

const BODY = { "": sectionHome, donation: sectionDonation, deferrals: sectionDeferrals, blood: sectionBlood, vaccines: sectionVaccines, foreigners: sectionForeigners, places: sectionPlaces };

export function renderPage(lang, page) {
  const nav = pagesFor(lang).filter(p => p.slug).map(p => `<a href="${pagePath(lang, p.slug)}">${esc(tx(NAV[p.slug], lang))}</a>`).join(" · ");
  const langLinks = SEO_LANGS.filter(l => pagesFor(l).some(p => p.slug === page.slug))
    .map(l => `<a href="${pagePath(l, page.slug)}" hreflang="${l}" lang="${l}">${l.toUpperCase()}</a>`).join(" ");
  const html = `<div class="seo-content">
<header><a href="${pagePath(lang, "")}"><img src="/logo.png" alt="" width="40" height="40"> VaxSeal</a> <nav>${nav}</nav> <nav>${langLinks}</nav></header>
<main><h1>${esc(tx(page.h1, lang))}</h1>${BODY[page.slug](lang)}
<p><a href="/">${esc(tx(OPEN_APP, lang))}</a></p></main>
<footer><p>${esc(t("disclaimer", lang))}</p></footer>
</div>`;
  return { html, title: tx(page.title, lang), description: tx(page.description, lang) };
}

export function jsonLd(lang, page) {
  const url = SITE + pagePath(lang, page.slug);
  const website = { "@type": "WebSite", "@id": `${SITE}/#website`, name: "VaxSeal", url: `${SITE}/`, inLanguage: SEO_LANGS };
  if (!page.slug) {
    return {
      "@context": "https://schema.org",
      "@graph": [
        website,
        {
          "@type": "WebApplication", name: "VaxSeal", url, inLanguage: lang, applicationCategory: "HealthApplication",
          operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
          description: tx(page.description, lang), image: `${SITE}/og.png`,
        },
      ],
    };
  }
  const graph = [
    website,
    {
      "@type": "MedicalWebPage", "@id": url, url, name: tx(page.h1, lang), description: tx(page.description, lang), inLanguage: lang,
      isPartOf: { "@id": `${SITE}/#website` }, audience: { "@type": "PeopleAudience", geographicArea: { "@type": "Country", name: "Serbia" } },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "VaxSeal", item: SITE + pagePath(lang, "") },
        { "@type": "ListItem", position: 2, name: tx(page.h1, lang), item: url },
      ],
    },
  ];
  if (page.slug === "places") {
    graph.push({
      "@type": "ItemList",
      itemListElement: PLACES.map((p, i) => ({
        "@type": "ListItem", position: i + 1,
        item: {
          "@type": "MedicalOrganization", name: tx(p.name, lang), telephone: p.phone || undefined, url: p.url || undefined,
          address: { "@type": "PostalAddress", streetAddress: p.address, addressLocality: p.city, addressCountry: "RS" },
          ...(p.pos ? { geo: { "@type": "GeoCoordinates", latitude: p.pos[0], longitude: p.pos[1] } } : {}),
        },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
