import { createContext, useContext } from "react";

// Three interface languages. Content is written as { ru, en, sr } triplets and
// resolved with tx(). Serbian UI is written in Latin script.
export const LANGS = ["ru", "en", "sr"];
export const LANG_LABEL = { ru: "RU", en: "EN", sr: "SR" };
export const LOCALE = { ru: "ru-RU", en: "en-GB", sr: "sr-Latn-RS" };

export const LangContext = createContext({ lang: "ru", t: {}, setLang: () => {} });
export const useLang = () => useContext(LangContext);

// Resolve a { ru, en, sr } object (or a plain string) for the given language.
export function tx(value, lang) {
  if (value == null) return "";
  if (typeof value !== "object" || Array.isArray(value)) return value;
  for (const k of [lang, "en", "ru", "sr"]) if (value[k]) return value[k];
  return "";
}

// Turn a { key: { ru, en, sr } } dictionary into a flat { key: string } one.
export function buildDict(dict, lang) {
  const out = {};
  for (const k of Object.keys(dict)) out[k] = tx(dict[k], lang);
  return out;
}

// Guidance for immigrants (residence permits, documents) and the
// "what to say" phrasebook are shown only in the Russian and English UI.
export const hasImmigrantContent = lang => lang === "ru" || lang === "en";

export function detectLang() {
  const nav = (typeof navigator !== "undefined" && (navigator.languages || [navigator.language])) || [];
  for (const l of nav) {
    const code = String(l || "").toLowerCase();
    if (/^(sr|hr|bs|me)/.test(code)) return "sr";
    if (/^(ru|uk|be|kk)/.test(code)) return "ru";
    if (/^en/.test(code)) return "en";
  }
  return "ru";
}

// Serbian Cyrillic → Latin (used for live ITKS posts and for phrase transcripts).
const CYR = {
  "А":"A","Б":"B","В":"V","Г":"G","Д":"D","Ђ":"Đ","Е":"E","Ж":"Ž","З":"Z","И":"I","Ј":"J","К":"K","Л":"L","Љ":"Lj","М":"M","Н":"N","Њ":"Nj","О":"O","П":"P","Р":"R","С":"S","Т":"T","Ћ":"Ć","У":"U","Ф":"F","Х":"H","Ц":"C","Ч":"Č","Џ":"Dž","Ш":"Š",
  "а":"a","б":"b","в":"v","г":"g","д":"d","ђ":"đ","е":"e","ж":"ž","з":"z","и":"i","ј":"j","к":"k","л":"l","љ":"lj","м":"m","н":"n","њ":"nj","о":"o","п":"p","р":"r","с":"s","т":"t","ћ":"ć","у":"u","ф":"f","х":"h","ц":"c","ч":"č","џ":"dž","ш":"š",
};
export function srLatin(text) {
  return String(text || "").replace(/[Ѐ-ӿ]/g, ch => CYR[ch] ?? ch);
}

export function LangToggle({ className = "" }) {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label="Language" className={`inline-flex border border-stone-300 rounded-md overflow-hidden text-[11px] font-semibold tracking-wide ${className}`}>
      {LANGS.map(l => (
        <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
          className={`px-2 py-1 transition-colors ${lang === l ? "bg-stone-900 text-paper" : "text-stone-500 hover:text-stone-900"}`}>
          {LANG_LABEL[l]}
        </button>
      ))}
    </div>
  );
}
