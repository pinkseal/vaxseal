import { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import { useLang, tx, LangToggle } from "../lib/i18n.jsx";
import { activeRecs } from "../lib/api.js";
import { PLACES, CITIES, mapsLink } from "../data/places.js";
import { ScreenHeader, Chip, Icon, ExtLink } from "../components/ui.jsx";

const COLORS = { donation: "#9e2a22", mobile: "#d06b1f", vaccination: "#256558" };

// One map for blood donation, mobile drives and vaccination points.
export default function MapScreen({ basic, recItems, initialFilter = "all" }) {
  const { t, lang } = useLang();
  const [filter, setFilter] = useState(initialFilter);
  const [city, setCity] = useState(basic.city || "Beograd");
  const [selected, setSelected] = useState(null);
  const mapEl = useRef(null);
  const mapRef = useRef(null);
  const layerRef = useRef(null);
  const markersRef = useRef({});

  useEffect(() => { setFilter(initialFilter); }, [initialFilter]);

  // Admin-published mobile points with coordinates join the static list.
  const points = useMemo(() => {
    const adminPoints = activeRecs(recItems, { category: "mobile" })
      .filter(r => Number.isFinite(r.lat) && Number.isFinite(r.lng))
      .map(r => ({
        id: `rec-${r.id}`, kind: "mobile", city: r.city || "", pos: [r.lat, r.lng],
        name: r.title, address: r.place || "", note: r.text, url: r.link,
        hours: r.date ? { ru: r.date, en: r.date, sr: r.date } : null,
        mapsQuery: `${r.lat},${r.lng}`,
      }));
    return [...PLACES, ...adminPoints];
  }, [recItems]);

  const visible = points.filter(p =>
    filter === "all" ? true :
    filter === "donation" ? (p.kind === "donation" || p.kind === "mobile") :
    p.kind === filter);

  useEffect(() => {
    if (!mapEl.current || mapRef.current) return;
    const c = CITIES.find(x => x.id === city) || CITIES[0];
    const map = L.map(mapEl.current, { zoomControl: false, attributionControl: true }).setView(c.center, c.zoom);
    L.control.zoom({ position: "bottomright" }).addTo(map);
    L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
      maxZoom: 19, subdomains: "abcd",
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
    }).addTo(map);
    layerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;
    setTimeout(() => map.invalidateSize(), 50);
    return () => { map.remove(); mapRef.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    layer.clearLayers();
    markersRef.current = {};
    visible.forEach(p => {
      const m = L.circleMarker(p.pos, {
        radius: 8, color: "#fff", weight: 2, fillColor: COLORS[p.kind], fillOpacity: 1,
      }).addTo(layer);
      m.bindTooltip(tx(p.name, lang), { direction: "top", offset: [0, -6] });
      m.on("click", () => setSelected(p.id));
      markersRef.current[p.id] = m;
    });
  }, [visible.map(p => p.id).join(","), lang]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const c = CITIES.find(x => x.id === city);
    if (c && mapRef.current) mapRef.current.flyTo(c.center, c.zoom, { duration: 0.6 });
  }, [city]);

  const focus = p => {
    setSelected(p.id);
    if (mapRef.current) mapRef.current.flyTo(p.pos, 15, { duration: 0.6 });
  };

  const list = visible.filter(p => !p.city || p.city === city);
  const kindLabel = { donation: t.kindDonation, vaccination: t.kindVaccination, mobile: t.kindMobile };

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <ScreenHeader title={t.mapTitle} right={<LangToggle />}>
        <div className="flex gap-1.5 mt-3 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          <Chip active={filter === "all"} onClick={() => setFilter("all")}>{t.filterAll}</Chip>
          <Chip active={filter === "donation"} onClick={() => setFilter("donation")} accent="blood">{t.filterDonation}</Chip>
          <Chip active={filter === "mobile"} onClick={() => setFilter("mobile")} accent="blood">{t.filterMobile}</Chip>
          <Chip active={filter === "vaccination"} onClick={() => setFilter("vaccination")} accent="pine">{t.filterVaccination}</Chip>
        </div>
      </ScreenHeader>
      <div className="relative h-[42%] min-h-[220px] flex-shrink-0 border-y border-stone-200">
        <div ref={mapEl} className="absolute inset-0" />
        <div className="absolute top-2 left-2 z-[500] flex gap-1">
          {CITIES.map(c => (
            <button key={c.id} onClick={() => setCity(c.id)}
              className={`px-2.5 py-1 rounded-md text-[12px] font-medium shadow-sm border ${city === c.id ? "bg-ink text-paper border-ink" : "bg-white/95 border-stone-300 text-stone-700"}`}>
              {tx(c.name, lang)}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-auto px-5 py-3 flex flex-col gap-2">
        <div className="flex gap-3 text-[12px] text-stone-500">
          {Object.entries(COLORS).map(([k, col]) => (
            <span key={k} className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ background: col }} />{kindLabel[k]}</span>
          ))}
        </div>
        {list.map(p => (
          <div key={p.id} onClick={() => focus(p)} role="button" tabIndex={0}
            className={`bg-white border rounded-lg p-3.5 cursor-pointer ${selected === p.id ? "border-ink" : "border-stone-200 hover:border-stone-400"}`}>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: COLORS[p.kind] }} />
              <span className="text-[11px] uppercase tracking-wider font-semibold text-stone-500">{kindLabel[p.kind]}</span>
            </div>
            <div className="text-[15px] font-medium mt-1">{tx(p.name, lang)}</div>
            {(p.address || p.hours) && <div className="text-[13px] text-stone-500">{[p.address, tx(p.hours, lang)].filter(Boolean).join(" · ")}</div>}
            {selected === p.id && p.note && <div className="text-[13px] text-stone-700 mt-1">{tx(p.note, lang)}</div>}
            <div className="flex gap-4 mt-2 text-[13px]" onClick={e => e.stopPropagation()}>
              <ExtLink href={mapsLink(p.mapsQuery)} className="text-stone-700">{t.route}</ExtLink>
              {p.phone && <a href={`tel:${p.phone.replace(/\s/g, "")}`} className="text-stone-700 inline-flex items-center gap-1"><Icon name="phone" className="w-3.5 h-3.5" />{p.phone}</a>}
              {p.url && <ExtLink href={p.url} className="text-stone-700">{t.website}</ExtLink>}
            </div>
          </div>
        ))}
        <p className="text-[12px] text-stone-500 mt-1">{t.mapNote}</p>
      </div>
    </div>
  );
}
