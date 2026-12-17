import { useState } from "react";
import { useLang, tx, srLatin } from "../lib/i18n.jsx";
import { terms, TERMS_UPDATED } from "../data/terms.js";
import { sourceList, CONTENT_REVISED } from "../data/sources.js";
import { bloodGroupName } from "../data/donation.js";
import { Card, SectionLabel, Sheet, BulletList, Icon, ExtLink, formatDate, Chip, Collapsible } from "./ui.jsx";

// ── Phrasebook sheet (RU / EN only) ──
export function PhrasesSheet({ title, groups, tips, onClose }) {
  const { t, lang } = useLang();
  const [copied, setCopied] = useState(null);
  const copy = (text, id) => {
    navigator.clipboard?.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 1500);
  };
  return (
    <Sheet kicker={lang === "ru" ? "Фразы на сербском" : "Serbian phrases"} title={title} onClose={onClose}>
      <p className="text-[14px] text-stone-600">{t.phrasesIntro}</p>
      {groups.map((g, gi) => (
        <div key={gi}>
          <SectionLabel>{tx(g.title, lang)}</SectionLabel>
          <div className="flex flex-col gap-2">
            {g.items.map((item, i) => {
              const id = `${gi}-${i}`;
              return (
                <button key={i} onClick={() => copy(item.sr, id)}
                  className="bg-white border border-stone-200 rounded-lg p-3.5 text-left hover:border-stone-400 transition-colors">
                  <div className="text-[13px] text-stone-500 mb-1">{tx(item, lang)}</div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-[16px] font-medium text-ink leading-snug">{item.sr}</div>
                    <span className={`text-[11px] flex-shrink-0 px-2 py-0.5 rounded border ${copied === id ? "border-pine-200 bg-pine-50 text-pine-700" : "border-stone-200 text-stone-400"}`}>
                      {copied === id ? t.copied : t.copy}
                    </span>
                  </div>
                  <div className="text-[13px] text-stone-500 mt-1 italic">{srLatin(item.sr)}</div>
                </button>
              );
            })}
          </div>
        </div>
      ))}
      {tips?.length > 0 && (
        <Card>
          <SectionLabel>{t.usefulToKnow}</SectionLabel>
          <BulletList items={tips.map(x => tx(x, lang))} />
        </Card>
      )}
    </Sheet>
  );
}

// ── "If you're a foreigner" block (RU / EN only) ──
export function ImmigrantBlock({ data, accent = "blood", defaultOpen = false }) {
  const { t, lang } = useLang();
  const tabs = [data.withPermit, data.permitNoInsurance, data.withoutPermit].filter(Boolean);
  const [active, setActive] = useState(0);
  const cur = tabs[active];
  return (
    <Collapsible defaultOpen={defaultOpen} tone={accent === "blood" ? "blood" : "pine"} title={tx(data.title, lang)}
      icon={<Icon name="globe" className={`w-5 h-5 flex-shrink-0 ${accent === "blood" ? "text-blood-700" : "text-pine-700"}`} />}>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {tabs.map((tab, i) => (
          <Chip key={i} active={active === i} onClick={() => setActive(i)} accent="pine">{tx(tab.label, lang)}</Chip>
        ))}
      </div>
      <BulletList items={cur.items.map(x => tx(x, lang))} />
      {cur !== data.withoutPermit && (
        <div className="mt-4 pt-3 border-t border-stone-200/70">
          <div className="label mb-2">{t.documents}</div>
          <BulletList items={data.documents.items.map(x => tx(x, lang))} marker="▪" />
        </div>
      )}
      <p className="text-[12px] text-stone-500 mt-3">{tx(data.note, lang)}</p>
    </Collapsible>
  );
}

// ── Admin-published advice ──
export const SOURCE_KEY = { redcross: "srcRedCross", domzdravlja: "srcDomZdravlja", institute: "srcInstitute", itks: "srcItks", doctor: "srcDoctor", partner: "srcPartner", other: "srcOther" };

export function NewsItem({ r }) {
  const { t, lang } = useLang();
  const title = tx(r.title, lang);
  const text = tx(r.text, lang);
  return (
    <div className="bg-white border border-stone-200 rounded-lg p-4">
      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">{r.sourceName || t[SOURCE_KEY[r.source] || "srcOther"]}</span>
        {r.date && <span className="text-[12px] text-stone-400">· {formatDate(r.date, lang)}</span>}
        {r.until && <span className="text-[12px] text-stone-400">· {t.until} {formatDate(r.until, lang, { day: "numeric", month: "short" })}</span>}
      </div>
      {title && <div className="text-[15px] font-semibold text-ink leading-snug">{title}</div>}
      {text && <div className="text-[14px] text-stone-700 leading-relaxed mt-1 whitespace-pre-line">{text}</div>}
      {r.link && <ExtLink href={r.link} className="text-[13px] text-stone-600 mt-2">{t.readMore}</ExtLink>}
    </div>
  );
}

export function NewsFeed({ items, accent = "blood" }) {
  const { t } = useLang();
  if (!items || items.length === 0) return null;
  return (
    <section>
      <SectionLabel>
        <span className="inline-flex items-center gap-1.5">
          <span className={`w-1.5 h-1.5 rounded-full ${accent === "blood" ? "bg-blood-500" : "bg-pine-500"}`} />{t.newsTitle}
        </span>
      </SectionLabel>
      <div className="flex flex-col gap-2">{items.slice(0, 5).map(r => <NewsItem key={r.id} r={r} />)}</div>
    </section>
  );
}

// ── Terms of use ──
export function TermsSheet({ onClose }) {
  const { t, lang } = useLang();
  return (
    <Sheet title={t.termsTitle} onClose={onClose}>
      {terms.map((s, i) => (
        <section key={i}>
          <div className="text-[14px] font-bold text-ink mb-1">{tx(s.h, lang)}</div>
          <p className="text-[14px] text-stone-700 leading-relaxed">{tx(s.p, lang)}</p>
        </section>
      ))}
      <p className="text-[12px] text-stone-500">{formatDate(TERMS_UPDATED, lang)}</p>
    </Sheet>
  );
}

// "Updated 16 Dec 2026 · Red Cross" under a place that the admin has corrected.
export function PlaceUpdated({ place, className = "" }) {
  const { t, lang } = useLang();
  if (!place?.edited || !place.updatedAt) return null;
  const who = place.sourceName || (place.source ? t[SOURCE_KEY[place.source] || "srcOther"] : "");
  return <div className={`text-[12px] text-stone-400 ${className}`}>{t.updatedOn} {formatDate(place.updatedAt.slice(0, 10), lang)}{who ? ` · ${who}` : ""}</div>;
}

// List of documents a section is based on, with the date of the last medical revision.
export function SourceList({ keys, className = "" }) {
  const { t, lang } = useLang();
  const items = sourceList(keys);
  if (!items.length) return null;
  return (
    <div className={`text-[12px] text-stone-500 leading-relaxed ${className}`}>
      <div className="font-semibold text-stone-600">{t.sourcesTitle}</div>
      <ul className="flex flex-col gap-0.5 mt-0.5">
        {items.map(s => <li key={s.url}><ExtLink href={s.url}>{tx(s.label, lang)}</ExtLink></li>)}
      </ul>
      <div className="mt-1">{t.contentRevised}: {formatDate(CONTENT_REVISED, lang)}</div>
    </div>
  );
}

// Blood group chip text: "0−" plus its spoken name ("первая отрицательная").
export function GroupLabel({ g }) {
  const { lang } = useLang();
  return (
    <span className="flex flex-col items-start leading-tight">
      <span className="tabular">{g}</span>
      <span className="text-[11px] font-normal opacity-80">{bloodGroupName(g, lang)}</span>
    </span>
  );
}
