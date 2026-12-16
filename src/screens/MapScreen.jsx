import { useEffect, useMemo, useState } from "react";
import { useLang, tx, LangToggle } from "../lib/i18n.jsx";
import { activeRecs } from "../lib/api.js";
import { PLACES, CITIES, mapsLink } from "../data/places.js";
import { ScreenHeader, Chip, Icon, ExtLink } from "../components/ui.jsx";

const COLORS = { donation: "#c8302a", mobile: "#e0782a", vaccination: "#0f8a88" };

// Google Maps embed (no API key needed). It shows the selected place;
// the list below switches the map between places.
function embedUrl(query, lang, zoom = 15) {
  const hl = lang === "sr" ? "sr-Latn" : lang;
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=${zoom}&hl=${hl}&output=embed`;
}

export default function MapScreen({ basic, recItems, initialFilter = "all" }) {
  const { t, lang } = useLang();
  const [filter, setFilter] = useState(initialFilter);
  const [city, setCity] = useState(basic.city || "Beograd");
  const [selected, setSelected] = useState(null);

  useEffect(() => { setFilter(initialFilter); }, [initialFilter]);

  // Admin-published mobile points join the built-in list.
  const points = useMemo(() => {
    const adminPoints = activeRecs(recItems, { category: "mobile" }).map(r => ({
      id: `rec-${r.id}`, kind: "mobile", city: r.city || "",
      name: r.title, address: r.place || "", note: r.text, url: r.link,
      hours: r.date ? { ru: r.date, en: r.date, sr: r.date } : null,
      mapsQuery: Number.isFinite(r.lat) && Number.isFinite(r.lng) ? `${r.lat},${r.lng}` : `${r.place || ""} ${r.city || ""}`.trim(),
    })).filter(p => p.mapsQuery);
    return [...PLACES, ...adminPoints];
  }, [recItems]);

  const list = points
    .filter(p => filter === "all" ? true : filter === "donation" ? (p.kind === "donation" || p.kind === "mobile") : p.kind === filter)
    .filter(p => !p.city || p.city === city);

  const current = list.find(p => p.id === selected) || list[0];
  const cityObj = CITIES.find(c => c.id === city);
  const query = current ? current.mapsQuery : `${tx(cityObj?.name, "sr")}, Srbija`;
  const kindLabel = { donation: t.kindDonation, vaccination: t.kindVaccination, mobile: t.kindMobile };

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <ScreenHeader title={t.mapTitle} right={<LangToggle />}>
        <div className="flex gap-1.5 mt-3 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          <Chip active={filter === "all"} onClick={() => { setFilter("all"); setSelected(null); }} accent="pine">{t.filterAll}</Chip>
          <Chip active={filter === "donation"} onClick={() => { setFilter("donation"); setSelected(null); }} accent="pine">{t.filterDonation}</Chip>
          <Chip active={filter === "mobile"} onClick={() => { setFilter("mobile"); setSelected(null); }} accent="pine">{t.filterMobile}</Chip>
          <Chip active={filter === "vaccination"} onClick={() => { setFilter("vaccination"); setSelected(null); }} accent="pine">{t.filterVaccination}</Chip>
        </div>
        <div className="flex gap-1.5 mt-2">
          {CITIES.map(c => (
            <button key={c.id} onClick={() => { setCity(c.id); setSelected(null); }}
              className={`px-2.5 py-1 rounded-md text-[12px] font-medium border ${city === c.id ? "bg-ink text-paper border-ink" : "bg-white border-stone-300 text-stone-700"}`}>
              {tx(c.name, lang)}
            </button>
          ))}
        </div>
      </ScreenHeader>
      <div className="relative h-[38%] min-h-[220px] flex-shrink-0 border-y border-stone-200 bg-stone-100">
        <iframe key={query + lang} title={t.mapTitle} src={embedUrl(query, lang, current ? 15 : cityObj?.zoom || 12)}
          className="absolute inset-0 w-full h-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
      <div className="flex-1 overflow-auto px-5 py-3 flex flex-col gap-2">
        {list.map(p => {
          const on = current && current.id === p.id;
          return (
            <div key={p.id} onClick={() => setSelected(p.id)} role="button" tabIndex={0}
              onKeyDown={e => (e.key === "Enter" || e.key === " ") && setSelected(p.id)}
              className={`bg-white border rounded-lg p-3.5 cursor-pointer ${on ? "border-pine-600 ring-1 ring-pine-600" : "border-stone-200 hover:border-stone-400"}`}>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: COLORS[p.kind] }} />
                <span className="text-[11px] uppercase tracking-wider font-semibold text-stone-500">{kindLabel[p.kind]}</span>
              </div>
              <div className="text-[14px] font-semibold mt-1">{tx(p.name, lang)}</div>
              {(p.address || p.hours) && <div className="text-[13px] text-stone-500">{[p.address, tx(p.hours, lang)].filter(Boolean).join(" · ")}</div>}
              {on && p.note && <div className="text-[13px] text-stone-700 mt-1">{tx(p.note, lang)}</div>}
              <div className="flex gap-4 mt-2 text-[13px]" onClick={e => e.stopPropagation()}>
                <ExtLink href={mapsLink(p.mapsQuery)} className="text-stone-700">{t.route}</ExtLink>
                {p.phone && <a href={`tel:${p.phone.replace(/\s/g, "")}`} className="text-stone-700 inline-flex items-center gap-1"><Icon name="phone" className="w-3.5 h-3.5" />{p.phone}</a>}
                {p.url && <ExtLink href={p.url} className="text-stone-700">{t.website}</ExtLink>}
              </div>
            </div>
          );
        })}
        <p className="text-[12px] text-stone-500 mt-1">{t.mapNote}</p>
      </div>
    </div>
  );
}
