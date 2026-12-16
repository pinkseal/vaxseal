import { useEffect, useMemo, useRef, useState } from "react";
import { useLang, tx, LangToggle } from "../lib/i18n.jsx";
import { activeRecs } from "../lib/api.js";
import { CITIES, mapsLink } from "../data/places.js";
import { usePlaces } from "../lib/places.jsx";
import { ScreenHeader, Chip, Icon, ExtLink } from "../components/ui.jsx";
import { PlaceUpdated } from "../components/content.jsx";

const COLORS = { donation: "#c8302a", mobile: "#e0782a", vaccination: "#0f8a88" };
const GOOGLE_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "";

// ── Google Maps JavaScript API (used when VITE_GOOGLE_MAPS_API_KEY is set) ──
let googlePromise = null;
function loadGoogle(lang) {
  if (typeof window === "undefined") return Promise.reject(new Error("no window"));
  if (window.google?.maps) return Promise.resolve(window.google.maps);
  if (!googlePromise) {
    googlePromise = new Promise((resolve, reject) => {
      const cb = "__vaxsealGmaps";
      window[cb] = () => resolve(window.google.maps);
      const s = document.createElement("script");
      const hl = lang === "sr" ? "sr-Latn" : lang;
      s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(GOOGLE_KEY)}&language=${hl}&region=RS&callback=${cb}&loading=async`;
      s.async = true;
      s.onerror = () => { googlePromise = null; reject(new Error("google maps failed")); };
      document.head.appendChild(s);
    });
  }
  return googlePromise;
}

// A tiny adapter so the screen logic is the same for Google and the OpenStreetMap fallback.
function createGoogleMap(el, gm, { center, zoom }) {
  const map = new gm.Map(el, {
    center: { lat: center[0], lng: center[1] }, zoom,
    disableDefaultUI: true, zoomControl: true, clickableIcons: false, gestureHandling: "greedy",
  });
  let markers = [];
  return {
    setPoints(points, onClick, label) {
      markers.forEach(m => m.setMap(null));
      markers = points.map(p => {
        const m = new gm.Marker({
          map, position: { lat: p.pos[0], lng: p.pos[1] }, title: label(p),
          icon: { path: gm.SymbolPath.CIRCLE, scale: 8, fillColor: COLORS[p.kind], fillOpacity: 1, strokeColor: "#fff", strokeWeight: 2 },
        });
        m.addListener("click", () => onClick(p.id));
        return m;
      });
    },
    fit(points, fallback) {
      if (points.length === 0) { map.setCenter({ lat: fallback.center[0], lng: fallback.center[1] }); map.setZoom(fallback.zoom); return; }
      if (points.length === 1) { map.setCenter({ lat: points[0].pos[0], lng: points[0].pos[1] }); map.setZoom(15); return; }
      const b = new gm.LatLngBounds();
      points.forEach(p => b.extend({ lat: p.pos[0], lng: p.pos[1] }));
      map.fitBounds(b, 48);
    },
    destroy() { markers.forEach(m => m.setMap(null)); },
  };
}

function createLeafletMap(L, el, { center, zoom }) {
  const map = L.map(el, { zoomControl: false }).setView(center, zoom);
  L.control.zoom({ position: "bottomright" }).addTo(map);
  L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
    maxZoom: 19, subdomains: "abcd",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
  }).addTo(map);
  const layer = L.layerGroup().addTo(map);
  setTimeout(() => map.invalidateSize(), 50);
  return {
    setPoints(points, onClick, label) {
      layer.clearLayers();
      points.forEach(p => {
        const m = L.circleMarker(p.pos, { radius: 8, color: "#fff", weight: 2, fillColor: COLORS[p.kind], fillOpacity: 1 }).addTo(layer);
        m.bindTooltip(label(p), { direction: "top", offset: [0, -6] });
        m.on("click", () => onClick(p.id));
      });
    },
    fit(points, fallback) {
      if (points.length === 0) map.setView(fallback.center, fallback.zoom);
      else if (points.length === 1) map.setView(points[0].pos, 15);
      else map.fitBounds(L.latLngBounds(points.map(p => p.pos)), { padding: [32, 32], maxZoom: 15 });
    },
    destroy() { map.remove(); },
  };
}

// One map for blood donation, mobile drives and vaccination points.
// Without a selection it shows every point that matches the filter; tapping a point
// (on the map or in the list) leaves only that point until "Show all" is pressed.
export default function MapScreen({ basic, recItems, filter = "all", onFilterChange, city: cityProp, onCityChange }) {
  const { t, lang } = useLang();
  const city = cityProp || basic.city || "Beograd";
  const setFilter = f => onFilterChange?.(f);
  const setCity = c => onCityChange?.(c);
  const [selected, setSelected] = useState(null);
  const [engine, setEngine] = useState(GOOGLE_KEY ? "google" : "osm");
  const mapEl = useRef(null);
  const mapRef = useRef(null);
  const [mapReady, setMapReady] = useState(0);

  const basePlaces = usePlaces();
  // Admin-published mobile points join the built-in list (only those with coordinates go on the map).
  const points = useMemo(() => {
    const adminPoints = activeRecs(recItems, { category: "mobile" }).map(r => {
      const hasPos = Number.isFinite(r.lat) && Number.isFinite(r.lng);
      return {
        id: `rec-${r.id}`, kind: "mobile", city: r.city || "", pos: hasPos ? [r.lat, r.lng] : null,
        name: r.title, address: r.place || "", note: r.text, url: r.link,
        hours: r.date ? { ru: r.date, en: r.date, sr: r.date } : null,
        mapsQuery: hasPos ? `${r.lat},${r.lng}` : `${r.place || ""} ${r.city || ""}`.trim(),
      };
    }).filter(p => p.mapsQuery);
    return [...basePlaces, ...adminPoints];
  }, [recItems, basePlaces]);

  const list = points
    .filter(p => filter === "all" ? true : filter === "donation" ? (p.kind === "donation" || p.kind === "mobile") : p.kind === filter)
    .filter(p => !p.city || p.city === city);
  const current = selected ? list.find(p => p.id === selected) || null : null;
  const onMap = (current ? [current] : list).filter(p => p.pos);
  const cityObj = CITIES.find(c => c.id === city) || CITIES[0];
  const kindLabel = { donation: t.kindDonation, vaccination: t.kindVaccination, mobile: t.kindMobile };

  // Create the map once (Google if a key is configured and loads, otherwise OpenStreetMap).
  useEffect(() => {
    let cancelled = false;
    const opts = { center: cityObj.center, zoom: cityObj.zoom };
    const make = async () => {
      if (engine === "google") {
        try {
          const gm = await loadGoogle(lang);
          if (cancelled || !mapEl.current) return;
          mapRef.current = createGoogleMap(mapEl.current, gm, opts);
        } catch {
          if (!cancelled) setEngine("osm");
          return;
        }
      } else {
        const L = (await import("leaflet")).default;
        if (cancelled || !mapEl.current) return;
        mapRef.current = createLeafletMap(L, mapEl.current, opts);
      }
      setMapReady(n => n + 1);
    };
    make();
    return () => { cancelled = true; mapRef.current?.destroy(); mapRef.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [engine]);

  const key = onMap.map(p => p.id).join(",");
  useEffect(() => {
    const m = mapRef.current;
    if (!m) return;
    m.setPoints(onMap, id => setSelected(id), p => tx(p.name, lang));
    m.fit(onMap, cityObj);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, lang, mapReady, city]);

  const pickFilter = f => { setFilter(f); setSelected(null); };
  const filters = [["all", t.filterAll], ["donation", t.filterDonation], ["mobile", t.filterMobile], ["vaccination", t.filterVaccination]];

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <ScreenHeader title={t.mapTitle} right={<LangToggle />}>
        <div className="flex gap-1.5 mt-3 flex-wrap">
          {filters.map(([id, label]) => <Chip key={id} active={filter === id} onClick={() => pickFilter(id)} accent="pine">{label}</Chip>)}
        </div>
        <div className="flex gap-1.5 mt-2">
          {CITIES.map(c => (
            <button key={c.id} onClick={() => { setCity(c.id); setSelected(null); }} aria-pressed={city === c.id}
              className={`px-2.5 py-1 rounded-md text-[12px] font-medium border ${city === c.id ? "bg-ink text-paper border-ink" : "bg-white border-stone-300 text-stone-700"}`}>
              {tx(c.name, lang)}
            </button>
          ))}
        </div>
      </ScreenHeader>
      <div className="relative h-[38%] min-h-[220px] flex-shrink-0 border-y border-stone-200 bg-stone-100">
        <div ref={mapEl} key={engine} className="absolute inset-0" aria-label={t.mapTitle} />
        {current && (
          <button onClick={() => setSelected(null)}
            className="absolute left-3 top-3 z-[500] bg-white border border-stone-300 shadow-sm rounded-md px-3 py-1.5 text-[13px] font-medium text-pine-800">
            {t.showAllPoints} ({list.length})
          </button>
        )}
      </div>
      <div className="flex-1 overflow-auto px-5 py-3 flex flex-col gap-2">
        {list.length === 0 && <p className="text-[14px] text-stone-500">{t.noPointsHere}</p>}
        {list.map(p => {
          const on = current && current.id === p.id;
          const toggle = () => setSelected(on ? null : p.id);
          return (
            <div key={p.id} onClick={toggle} role="button" tabIndex={0} aria-pressed={!!on}
              onKeyDown={e => (e.key === "Enter" || e.key === " ") && toggle()}
              className={`bg-white border rounded-lg p-3.5 cursor-pointer ${on ? "border-pine-600 ring-1 ring-pine-600" : "border-stone-200 hover:border-stone-400"}`}>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: COLORS[p.kind] }} />
                <span className="text-[11px] uppercase tracking-wider font-semibold text-stone-500">{kindLabel[p.kind]}</span>
              </div>
              <div className="text-[14px] font-semibold mt-1">{tx(p.name, lang)}</div>
              {(p.address || p.hours) && <div className="text-[13px] text-stone-500">{[p.address, tx(p.hours, lang)].filter(Boolean).join(" · ")}</div>}
              {on && p.note && <div className="text-[13px] text-stone-700 mt-1">{tx(p.note, lang)}</div>}
              <PlaceUpdated place={p} className="mt-1" />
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
