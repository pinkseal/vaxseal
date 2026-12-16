import { useLang } from "../lib/i18n.jsx";
import { PARTNERS } from "../data/partners.js";

export function Logo({ size = 32, className = "" }) {
  return <img src="/logo.png" alt="" width={size} height={size} className={`select-none ${className}`} draggable={false} />;
}

// Small logo + name, used in screen headers.
export function BrandMark({ className = "" }) {
  const { t } = useLang();
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <Logo size={26} />
      <span className="text-[17px] font-semibold tracking-tight">{t.appName}</span>
    </span>
  );
}

// Row of partner logos. Hidden when there are no partners.
export function PartnersStrip({ className = "", compact = false }) {
  const { t } = useLang();
  if (PARTNERS.length === 0) return null;
  const h = compact ? "h-7" : "h-9";
  return (
    <div className={className}>
      <div className={`label text-center ${compact ? "mb-2" : "mb-3"}`}>{t.partnersTitle}</div>
      <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
        {PARTNERS.map(p => {
          const img = <img src={p.logo} alt={p.name} title={p.name} className={`${h} w-auto max-w-[120px] object-contain`} loading="lazy" />;
          return (
            <li key={p.id}>
              {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer" className="block opacity-90 hover:opacity-100">{img}</a> : img}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// "About" card for the bottom of the logbook: logo, one line about the app, partners.
export function AboutCard() {
  const { t } = useLang();
  return (
    <div className="bg-white border border-stone-200 rounded-lg p-4 flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Logo size={48} />
        <div>
          <div className="text-[15px] font-semibold">{t.appName}</div>
          <div className="text-[13px] text-stone-600 leading-snug">{t.aboutLine}</div>
        </div>
      </div>
      <PartnersStrip compact className="border-t border-stone-100 pt-3" />
    </div>
  );
}
