// Static, crawlable versions of the main sections, rendered at build time
// (scripts/prerender.mjs). Search engines and AI crawlers that don't run
// JavaScript read these; people get the app, which replaces this content.
import { tx } from "../lib/i18n.jsx";
import {
  donationIntro, eligibility, eligibilityNote, howToSteps, beforeTips, afterTips, adverseReactions, ironNote,
  permanentDeferrals, individualDeferrals, temporaryDeferrals, vaccineDeferrals, deferralNote, DONATION_SOURCES, ITKS_URL,
  components, componentsIntro, apheresisIntro, apheresisTypes, processSteps, testingNote, recoveryNote, compatNote,
} from "../data/donation.js";
import { sourceList, CONTENT_REVISED } from "../data/sources.js";
import { donationImmigrants, vaccinationImmigrants } from "../data/immigrants.js";
import { adultBoosters, adultNoRecordsText, ADULT_SOURCE_KEYS, ADULT_FIELDS, ADULT_CATEGORIES, vaccineSafety } from "../data/adultBoosters.js";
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
    title: T("Донорство крови и прививки в Сербии — журнал, пункты, медотводы | VaxSeal", "Blood donation and vaccination in Serbia — logbook, sites, deferrals | VaxSeal", "Davanje krvi i vakcinacija u Srbiji — dnevnik, punktovi, odbijanja | VaxSeal"),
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
      "Временные, постоянные и индивидуальные противопоказания к сдаче крови по сербскому Правилнику о даваоцима крви (Сл. гласник РС 6/2019, 54/2026): болезни, прививки, процедуры, беременность.",
      "Temporary, permanent and case-by-case deferrals for blood donors under the Serbian Rulebook on blood donors (Official Gazette 6/2019, 54/2026): illnesses, vaccines, procedures, pregnancy.",
      "Privremeni, trajni i pojedinačno procenjivani razlozi za odbijanje davalaca po Pravilniku o davaocima krvi (Sl. glasnik RS 6/2019, 54/2026): bolesti, vakcine, zahvati, trudnoća.",
    ),
  },
  {
    slug: "blood",
    title: T("Компоненты крови и процедура донации — VaxSeal", "Blood components and the donation procedure — VaxSeal", "Komponente krvi i postupak davanja — VaxSeal"),
    h1: T("Компоненты крови и процедура сдачи", "Blood components and the donation procedure", "Komponente krvi i postupak davanja"),
    description: T(
      "Эритроциты, плазма и тромбоциты: кому они нужны и как хранятся. Как проходит сдача крови, виды афереза, восстановление и совместимость групп крови.",
      "Red cells, plasma and platelets: who needs them and how they are stored. The donation procedure, types of apheresis, recovery and blood group compatibility.",
      "Eritrociti, plazma i trombociti: kome su potrebni i kako se čuvaju. Postupak davanja, vrste afereze, oporavak i kompatibilnost krvnih grupa.",
    ),
  },
  {
    slug: "vaccines",
    title: T("Вакцинация взрослых в Сербии — VaxSeal", "Adult vaccination in Serbia — VaxSeal", "Vakcinacija odraslih u Srbiji — VaxSeal"),
    h1: T("Вакцинация взрослых", "Adult vaccination", "Vakcinacija odraslih"),
    description: T(
      "Прививки для взрослых в Сербии: столбняк и коклюш, гепатиты A и B, корь, грипп, пневмококк, ВПЧ, зостер, RSV, вакцины для поездок. Схемы, противопоказания, донорство после прививки, экстренная профилактика.",
      "Adult vaccines in Serbia: tetanus and pertussis, hepatitis A and B, measles, flu, pneumococcus, HPV, shingles, RSV and travel vaccines. Schedules, contraindications, donating after vaccination, emergency prophylaxis.",
      "Vakcine za odrasle u Srbiji: tetanus i veliki kašalj, hepatitis A i B, male boginje, grip, pneumokok, HPV, zoster, RSV i vakcine za putovanja. Šeme, kontraindikacije, davanje krvi posle vakcine.",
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

// ── Long-tail pages: one per city, one per adult vaccine, and an FAQ ──
// Each answers one kind of search ("где сдать кровь в Нише", "прививка от
// столбняка взрослому", "можно ли сдавать кровь после татуировки") with text
// taken from src/data — nothing here adds new medical claims.
const CITY_SLUG = { Beograd: "belgrade", "Novi Sad": "novi-sad", "Niš": "nis" };
const CITY_IN = {
  Beograd: T("в Белграде", "in Belgrade", "u Beogradu"),
  "Novi Sad": T("в Нови-Саде", "in Novi Sad", "u Novom Sadu"),
  "Niš": T("в Нише", "in Niš", "u Nišu"),
};
export const citySlug = id => `donate-blood-${CITY_SLUG[id]}`;
const fill = (tpl, map) => Object.fromEntries(Object.entries(tpl).map(([l, v]) => [l, v.replace(/\{(\w+)\}/g, (_, k) => tx(map[k], l))]));

for (const c of CITIES) {
  PAGES.push({
    slug: citySlug(c.id),
    city: c.id,
    title: fill(T("Где сдать кровь {in}: адреса, часы работы, телефоны | VaxSeal", "Where to donate blood {in}: addresses, hours, phones | VaxSeal", "Gde dati krv {in}: adrese, radno vreme, telefoni | VaxSeal"), { in: CITY_IN[c.id] }),
    h1: fill(T("Где сдать кровь {in}", "Where to donate blood {in}", "Gde dati krv {in}"), { in: CITY_IN[c.id] }),
    description: fill(T(
      "Пункты сдачи крови {in}: адреса, часы работы и телефоны, мобильные акции, условия для доноров и медотводы по сербским правилам.",
      "Blood donation sites {in}: addresses, opening hours and phone numbers, mobile drives, donor criteria and Serbian deferral rules.",
      "Punktovi za davanje krvi {in}: adrese, radno vreme i telefoni, mobilne akcije, uslovi za davaoce i razlozi za odbijanje.",
    ), { in: CITY_IN[c.id] }),
  });
}

for (const b of adultBoosters) {
  PAGES.push({
    slug: `vaccine-${b.id}`,
    vaccine: b.id,
    title: Object.fromEntries(SEO_LANGS.map(l => [l, `${tx(b.name, l)}: ${tx(T("прививка взрослым в Сербии", "adult vaccination in Serbia", "vakcinacija odraslih u Srbiji"), l)} | VaxSeal`])),
    h1: Object.fromEntries(SEO_LANGS.map(l => [l, `${tx(b.name, l)}: ${tx(T("прививка взрослым", "vaccination for adults", "vakcinacija odraslih"), l)}`])),
    description: Object.fromEntries(SEO_LANGS.map(l => {
      const text = [b.who, b.course, b.booster].filter(Boolean).map(x => tx(x, l)).join(" ");
      return [l, text.length > 158 ? text.slice(0, text.lastIndexOf(" ", 155)) + "…" : text];
    })),
  });
}

PAGES.push({
  slug: "faq",
  title: T("Донорство крови в Сербии: частые вопросы — татуировка, прививка, простуда, интервал | VaxSeal", "Blood donation in Serbia FAQ: tattoos, vaccines, colds, intervals | VaxSeal", "Davanje krvi u Srbiji — česta pitanja: tetovaža, vakcina, prehlada, razmak | VaxSeal"),
  h1: T("Частые вопросы о донорстве крови и прививках в Сербии", "Blood donation and vaccination in Serbia: frequently asked questions", "Česta pitanja o davanju krvi i vakcinaciji u Srbiji"),
  description: T(
    "Как часто можно сдавать кровь, кто может быть донором, можно ли сдавать кровь после татуировки, прививки, простуды, удаления зуба, во время месячных; может ли иностранец сдать кровь в Сербии.",
    "How often you can give blood, who can donate, donating after a tattoo, vaccine, cold or tooth extraction, during your period, and whether foreigners can donate in Serbia.",
    "Koliko često se može davati krv, ko može biti davalac, davanje krvi posle tetovaže, vakcine, prehlade, vađenja zuba i tokom menstruacije.",
  ),
});

export const pagesFor = lang => PAGES.filter(p => !p.langs || p.langs.includes(lang));
export const pagePath = (lang, slug) => `/${lang}/${slug ? `${slug}/` : ""}`;

const NAV = {
  donation: T("Как стать донором", "How to donate", "Kako dati krv"),
  deferrals: T("Медотводы", "Deferrals", "Odbijanja"),
  blood: T("Компоненты и процедура", "Components & procedure", "Komponente i postupak"),
  vaccines: T("Вакцинация взрослых", "Adult vaccination", "Vakcinacija odraslih"),
  foreigners: T("Иностранцам", "For foreigners", ""),
  places: T("Пункты", "Places", "Punktovi"),
  faq: T("Вопросы", "FAQ", "Pitanja"),
};
const OPEN_APP = T("Открыть приложение", "Open the app", "Otvori aplikaciju");
const sources = (keys, lang) => `<h2>${esc(t("sourcesTitle", lang))}</h2>
<ul>${sourceList(keys).map(s => `<li><a href="${esc(s.url)}" rel="noopener">${esc(tx(s.label, lang))}</a></li>`).join("")}</ul>
<p>${esc(t("contentRevised", lang))}: ${CONTENT_REVISED}</p>`;
const rows = (list, lang) => `<ul>${list.map(r => `<li>${esc(tx(r.what, lang))}: ${esc(tx(r.period, lang))}${r.from ? ` (${esc(tx(r.from, lang))})` : ""}</li>`).join("")}</ul>`;

function sectionDonation(lang) {
  const where = PLACES.filter(p => p.kind === "donation" || p.kind === "mobile");
  return `
<p>${esc(tx(donationIntro, lang))}</p>
<h2>${esc(t("stepsTitle", lang))}</h2>
<ol>${howToSteps.map(s => `<li><strong>${esc(tx(s.title, lang))}.</strong> ${esc(tx(s.text, lang))}</li>`).join("")}</ol>
<h2>${esc(t("eligibilityTitle", lang))}</h2>
<dl>${eligibility.map(r => `<dt>${esc(tx(r.k, lang))}</dt><dd>${esc(tx(r.v, lang))}</dd>`).join("")}</dl>
<p>${esc(tx(eligibilityNote, lang))}</p>
<h2>${esc(t("beforeTitle", lang))}</h2>${ul(beforeTips.map(x => tx(x, lang)))}
<h2>${esc(t("afterTitle", lang))}</h2>${ul(afterTips.map(x => tx(x, lang)))}
<h2>${esc(t("reactionsTitle", lang))}</h2>${ul(adverseReactions.map(r => `${tx(r.what, lang)}: ${tx(r.action, lang)}`))}
<h2>${esc(t("ironTitle", lang))}</h2><p>${esc(tx(ironNote, lang))}</p>
<h2>${esc(t("whereDonate", lang))}</h2>${placesList(where, lang)}
${sources(DONATION_SOURCES.how, lang)}`;
}

function sectionDeferrals(lang) {
  return `
<p>${esc(t("deferralsIntro", lang))}</p>
<h2>${esc(t("temporaryTitle", lang))}</h2>${rows(temporaryDeferrals, lang)}
<h2>${esc(t("vaccineDeferralsTitle", lang))}</h2>${rows(vaccineDeferrals, lang)}
<h2>${esc(t("individualTitle", lang))}</h2>${ul(individualDeferrals.map(r => `${tx(r.what, lang)}: ${tx(r.text, lang)}`))}
<h2>${esc(t("permanentTitle", lang))}</h2>${ul(permanentDeferrals.map(x => tx(x, lang)))}
<p>${esc(tx(deferralNote, lang))}</p>
${sources(DONATION_SOURCES.deferrals, lang)}`;
}

function sectionBlood(lang) {
  return `
<h2>${esc(t("componentsTitle", lang))}</h2>
<p>${esc(tx(componentsIntro, lang))}</p>
${components.map(c => `<h3>${esc(tx(c.name, lang))}</h3><p>${esc(t("storage", lang))}: ${esc(tx(c.store, lang))}. ${esc(t("usedFor", lang))}: ${esc(tx(c.use, lang))}</p>`).join("")}
<h2>${esc(t("processTitle", lang))}</h2>
<ol>${processSteps.map(s => `<li><strong>${esc(tx(s.t, lang))}</strong>${s.m ? ` (${esc(s.m)})` : ""}: ${esc(tx(s.x, lang))}</li>`).join("")}</ol>
<p>${esc(tx(recoveryNote, lang))}</p>
<h2>${esc(t("testingTitle", lang))}</h2><p>${esc(tx(testingNote, lang))}</p>
<h2>${esc(t("apheresisTitle", lang))}</h2><p>${esc(tx(apheresisIntro, lang))}</p>
${apheresisTypes.map(a => `<h3>${esc(tx(a.name, lang))}</h3><p>${esc(tx(a.text, lang))}</p>`).join("")}
<h2>${esc(t("compatTitle", lang))}</h2><p>${esc(tx(compatNote, lang))}</p>
${sources(DONATION_SOURCES.blood, lang)}`;
}

function sectionVaccines(lang) {
  const where = PLACES.filter(p => p.kind === "vaccination");
  return `
<p>${esc(t("adultIntro", lang))}</p>
<h2>${esc(t("adultCategoriesTitle", lang))}</h2>${ul(ADULT_CATEGORIES.map(c => `${tx(c.label, lang)}: ${tx(c.text, lang)}`))}
${adultBoosters.map(b => `<h2>${link(lang, `vaccine-${b.id}`, tx(b.name, lang))}</h2>
${ADULT_FIELDS.filter(([f]) => b[f]).map(([f, label]) => `<p><strong>${esc(t(label, lang))}:</strong> ${esc(tx(b[f], lang))}</p>`).join("\n")}`).join("")}
${vaccineSafety.map(s => `<h2>${esc(tx(s.title, lang))}</h2>${ul(s.items.map(x => tx(x, lang)))}`).join("")}
<h2>${esc(t("adultNoRecords", lang))}</h2><p>${esc(tx(adultNoRecordsText, lang))}</p>
${sources(ADULT_SOURCE_KEYS, lang)}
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
  return `<ul>${PAGES.filter(p => p.city).map(p => `<li>${link(lang, p.slug, tx(p.h1, lang))}</li>`).join("")}</ul>
<h2>${esc(t("kindDonation", lang))}</h2>${placesList(PLACES.filter(p => p.kind !== "vaccination"), lang)}
<h2>${esc(t("kindVaccination", lang))}</h2>${placesList(PLACES.filter(p => p.kind === "vaccination"), lang)}`;
}

function sectionHome(lang) {
  return `<p>${esc(t("welcomeLine1", lang))}</p>
<ul>${pagesFor(lang).filter(p => p.slug && NAV[p.slug]).map(p => `<li><a href="${pagePath(lang, p.slug)}">${esc(tx(p.h1, lang))}</a>: ${esc(tx(p.description, lang))}</li>`).join("")}</ul>
<ul>${PAGES.filter(p => p.city).map(p => `<li>${link(lang, p.slug, tx(p.h1, lang))}</li>`).join("")}</ul>
<p>${esc(t("noSignup", lang))}</p>`;
}

const link = (lang, slug, text) => `<a href="${pagePath(lang, slug)}">${esc(text)}</a>`;
const deferralLine = (r, lang) => `${tx(r.what, lang)}: ${tx(r.period, lang)}${r.from ? ` (${tx(r.from, lang)})` : ""}.`;

function sectionCity(lang, page) {
  const donate = PLACES.filter(p => p.city === page.city && p.kind !== "vaccination");
  const vax = PLACES.filter(p => p.city === page.city && p.kind === "vaccination");
  const others = CITIES.filter(c => c.id !== page.city);
  return `<p>${esc(tx(page.description, lang))}</p>
<h2>${esc(t("kindDonation", lang))}</h2>${placesList(donate, lang)}
<p>${esc(tx(T(
    "Мобильные акции Института за трансфузию крви Србије проходят в разных районах и городах; актуальный график —",
    "Mobile drives by the Blood Transfusion Institute of Serbia move between neighbourhoods and towns; current schedule:",
    "Mobilne akcije Instituta za transfuziju krvi Srbije održavaju se u raznim delovima grada i mestima; aktuelni raspored:",
  ), lang))} <a href="${ITKS_URL}" rel="noopener">itks.rs</a>.</p>
<h2>${esc(t("eligibilityTitle", lang))}</h2>
<dl>${eligibility.map(r => `<dt>${esc(tx(r.k, lang))}</dt><dd>${esc(tx(r.v, lang))}</dd>`).join("")}</dl>
<p>${esc(tx(eligibilityNote, lang))}</p>
<ul><li>${link(lang, "donation", tx(PAGES.find(p => p.slug === "donation").h1, lang))}</li>
<li>${link(lang, "deferrals", tx(PAGES.find(p => p.slug === "deferrals").h1, lang))}</li>
<li>${link(lang, "faq", tx(PAGES.find(p => p.slug === "faq").h1, lang))}</li></ul>
${vax.length ? `<h2>${esc(t("kindVaccination", lang))}</h2>${placesList(vax, lang)}` : ""}
<p>${others.map(c => link(lang, citySlug(c.id), tx(PAGES.find(p => p.city === c.id).h1, lang))).join(" · ")}</p>`;
}

function sectionVaccine(lang, page) {
  const b = adultBoosters.find(x => x.id === page.vaccine);
  const cat = ADULT_CATEGORIES.find(c => c.id === b.category);
  const where = PLACES.filter(p => p.kind === "vaccination");
  return `${cat ? `<p><strong>${esc(tx(cat.label, lang))}.</strong> ${esc(tx(cat.text, lang))}</p>` : ""}
${ADULT_FIELDS.filter(([f]) => b[f]).map(([f, label]) => `<h2>${esc(t(label, lang))}</h2><p>${esc(tx(b[f], lang))}</p>`).join("\n")}
<h2>${esc(t("adultNoRecords", lang))}</h2><p>${esc(tx(adultNoRecordsText, lang))}</p>
<p>${link(lang, "vaccines", tx(PAGES.find(p => p.slug === "vaccines").h1, lang))}</p>
${sources(ADULT_SOURCE_KEYS, lang)}
<h2>${esc(t("whereTitle", lang))}</h2>${placesList(where, lang)}`;
}

// Questions people actually type into search. Answers are assembled from the
// same reviewed data the app shows.
const byEn = (list, word) => list.find(r => tx(r.what, "en").includes(word));
export function faqItems(lang) {
  const interval = eligibility.find(r => tx(r.k, "en") === "Interval");
  const basics = eligibility.filter(r => ["Age", "Weight", "Haemoglobin"].includes(tx(r.k, "en")));
  const defer = (...words) => words.map(w => byEn(temporaryDeferrals, w)).filter(Boolean).map(r => deferralLine(r, lang)).join(" ") + " " + tx(deferralNote, lang);
  const items = [
    [T("Как часто можно сдавать кровь?", "How often can you donate blood?", "Koliko često se može davati krv?"),
      `${tx(interval.v, lang).replace(/^./, ch => ch.toUpperCase())}. ${tx(eligibilityNote, lang)}`],
    [T("Кто может стать донором крови в Сербии?", "Who can donate blood in Serbia?", "Ko može da bude davalac krvi u Srbiji?"),
      basics.map(r => `${tx(r.k, lang)}: ${tx(r.v, lang)}`).join("; ") + ". " + tx(eligibilityNote, lang)],
    [T("Можно ли сдавать кровь после татуировки или пирсинга?", "Can I donate blood after a tattoo or piercing?", "Da li mogu da dam krv posle tetovaže ili pirsinga?"), defer("Tattoo")],
    [T("Можно ли сдавать кровь после удаления зуба?", "Can I donate blood after a tooth extraction?", "Da li mogu da dam krv posle vađenja zuba?"), defer("Tooth extraction")],
    [T("Можно ли сдавать кровь после простуды или ОРВИ?", "Can I donate blood after a cold?", "Da li mogu da dam krv posle prehlade?"), defer("Mild infection", "Runny nose")],
    [T("Можно ли сдавать кровь после прививки?", "Can I donate blood after a vaccine?", "Da li mogu da dam krv posle vakcinacije?"),
      vaccineDeferrals.map(r => deferralLine(r, lang)).join(" ") + " " + tx(deferralNote, lang)],
    [T("Можно ли сдавать кровь во время месячных?", "Can I donate blood during my period?", "Da li mogu da dam krv tokom menstruacije?"), defer("Menstruation")],
    [T("Можно ли сдавать кровь после родов и при кормлении грудью?", "Can I donate blood after giving birth or while breastfeeding?", "Da li mogu da dam krv posle porođaja ili tokom dojenja?"), defer("Childbirth", "Breastfeeding")],
    [T("Можно ли сдавать кровь после алкоголя?", "Can I donate blood after drinking alcohol?", "Da li mogu da dam krv posle alkohola?"), defer("Heavy drinking")],
    [T("Можно ли сдавать кровь с низким гемоглобином?", "Can I donate blood with low haemoglobin?", "Da li mogu da dam krv sa niskim hemoglobinom?"), defer("Low haemoglobin")],
  ];
  if (lang !== "sr") {
    const im = donationImmigrants;
    items.push([T("Может ли иностранец сдать кровь в Сербии?", "Can a foreigner donate blood in Serbia?", ""),
      [im.withPermit.items[0], im.withoutPermit.items[0], im.note].map(x => tx(x, lang)).join(" ")]);
    items.push([T("Дают ли выходной за сдачу крови в Сербии?", "Do you get a day off for donating blood in Serbia?", ""),
      tx(im.withPermit.items[2], lang)]);
  }
  for (const c of CITIES) {
    const here = PLACES.filter(p => p.city === c.id && p.kind !== "vaccination");
    if (!here.length) continue;
    const pg = PAGES.find(p => p.city === c.id);
    items.push([{ [lang]: tx(pg.h1, lang) + "?" },
      here.map(p => `${tx(p.name, lang)}, ${p.address}${p.hours ? ` (${tx(p.hours, lang)})` : ""}${p.phone ? `, ${p.phone}` : ""}`).join("; ") + ".", citySlug(c.id)]);
  }
  return items.map(([q, a, slug]) => ({ q: tx(q, lang), a, slug }));
}

function sectionFaq(lang) {
  return faqItems(lang).map(({ q, a, slug }) => `<h2>${esc(q)}</h2><p>${esc(a)}</p>${slug ? `<p>${link(lang, slug, tx(PAGES.find(p => p.slug === slug).h1, lang))}</p>` : ""}`).join("\n")
    + `\n<p>${link(lang, "deferrals", tx(PAGES.find(p => p.slug === "deferrals").h1, lang))} · ${link(lang, "donation", tx(PAGES.find(p => p.slug === "donation").h1, lang))}</p>`;
}

const BODY = { "": sectionHome, donation: sectionDonation, deferrals: sectionDeferrals, blood: sectionBlood, vaccines: sectionVaccines, foreigners: sectionForeigners, places: sectionPlaces, faq: sectionFaq };
const bodyFor = page => BODY[page.slug] || (page.city ? sectionCity : page.vaccine ? sectionVaccine : null);

export function renderPage(lang, page) {
  const nav = pagesFor(lang).filter(p => p.slug && NAV[p.slug]).map(p => `<a href="${pagePath(lang, p.slug)}">${esc(tx(NAV[p.slug], lang))}</a>`).join(" · ");
  const langLinks = SEO_LANGS.filter(l => pagesFor(l).some(p => p.slug === page.slug))
    .map(l => `<a href="${pagePath(l, page.slug)}" hreflang="${l}" lang="${l}">${l.toUpperCase()}</a>`).join(" ");
  const html = `<div class="seo-content">
<header><a href="${pagePath(lang, "")}"><img src="/logo.png" alt="" width="40" height="40"> VaxSeal</a> <nav>${nav}</nav> <nav>${langLinks}</nav></header>
<main><h1>${esc(tx(page.h1, lang))}</h1>${bodyFor(page)(lang, page)}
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
  if (page.slug === "faq") {
    graph.push({
      "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: lang,
      mainEntity: faqItems(lang).map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    });
  }
  if (page.city) {
    graph.push({
      "@type": "ItemList", name: tx(page.h1, lang),
      itemListElement: PLACES.filter(p => p.city === page.city && p.kind !== "vaccination").map((p, i) => ({
        "@type": "ListItem", position: i + 1,
        item: {
          "@type": "MedicalOrganization", name: tx(p.name, lang), telephone: p.phone || undefined, url: p.url || undefined,
          address: { "@type": "PostalAddress", streetAddress: p.address, addressLocality: p.city, addressCountry: "RS" },
          ...(p.pos ? { geo: { "@type": "GeoCoordinates", latitude: p.pos[0], longitude: p.pos[1] } } : {}),
        },
      })),
    });
  }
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
