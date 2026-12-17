// ─── MAP POINTS ──────────────────────────────────────────────────────────────
// One shared map for blood donation and vaccination.
// Coordinates are approximate (building level); every card also links to
// Google Maps with a search query, which has current hours and routes.
// kind: "donation" | "vaccination" | "mobile" (mobile = ITKS drives and new pop-up points)

const T = (ru, en, sr) => ({ ru, en, sr });

export const CITIES = [
  { id: "Beograd", name: T("Белград", "Belgrade", "Beograd"), center: [44.807, 20.46], zoom: 12 },
  { id: "Novi Sad", name: T("Нови-Сад", "Novi Sad", "Novi Sad"), center: [45.252, 19.835], zoom: 13 },
  { id: "Niš", name: T("Ниш", "Niš", "Niš"), center: [43.32, 21.9], zoom: 13 },
];

// Older saved profiles stored the city in Cyrillic.
export function normalizeCity(city) {
  if (city === "Белград") return "Beograd";
  if (city === "Нови Сад") return "Novi Sad";
  return city || "";
}

export function cityName(id, lang) {
  const c = CITIES.find(c => c.id === id);
  return c ? (c.name[lang] || c.name.en) : id;
}

export const PLACES = [
  // ── Blood donation: permanent centres ──
  { id: "itks", kind: "donation", city: "Beograd", pos: [44.7993, 20.4697],
    name: T("Институт за трансфузију крви Србије", "Blood Transfusion Institute of Serbia", "Institut za transfuziju krvi Srbije"),
    address: "Svetog Save 39, Vračar", hours: T("Пн–Пт 7–19, Сб 8–15", "Mon–Fri 7–19, Sat 8–15", "Pon–pet 7–19, sub 8–15"),
    phone: "+381 11 244 2651", url: "https://itks.rs", mapsQuery: "Institut za transfuziju krvi Srbije, Svetog Save 39, Beograd",
    note: T("Главный центр страны: цельная кровь, плазма и тромбоциты.", "The national centre: whole blood, plasma and platelets.", "Glavni centar u zemlji: cela krv, plazma i trombociti.") },
  { id: "itks-usce", kind: "mobile", city: "Beograd", pos: [44.8160, 20.4365],
    name: T("Пункт ITKS в ТЦ Ušće", "ITKS point in Ušće mall", "Punkt ITKS u TC Ušće"),
    address: "Bulevar Mihajla Pupina 4, 2. sprat", hours: T("Будни 13–19, выходные 11–18", "Weekdays 13–19, weekends 11–18", "Radnim danima 13–19, vikendom 11–18"),
    url: "https://itks.rs/aktuelno.html#misija-4-usce", mapsQuery: "Ušće Shopping Center Beograd",
    note: T("Открыт с 13 декабря 2026 (акция «Миссия 4%»).", "Open since 13 December 2026 (“Mission 4%”).", "Otvoren od 13. decembra 2026 („Misija 4%”).") },
  { id: "ztk-vojvodina", kind: "donation", city: "Novi Sad", pos: [45.2483, 19.8227],
    name: T("Завод за трансфузију крви Војводине", "Vojvodina Blood Transfusion Institute", "Zavod za transfuziju krvi Vojvodine"),
    address: "Hajduk Veljkova 9a", hours: T("Пн–Пт с 7:00, Сб утром — уточняй", "Mon–Fri from 7:00, Sat mornings (check)", "Pon–pet od 7:00, sub pre podne — proveri"),
    mapsQuery: "Zavod za transfuziju krvi Vojvodine, Hajduk Veljkova 9a, Novi Sad",
    note: T("Главный центр Воеводины, рядом с Клиническим центром.", "The main centre for Vojvodina, next to the Clinical Centre.", "Glavni centar Vojvodine, pored Kliničkog centra.") },
  { id: "ztk-nis", kind: "donation", city: "Niš", pos: [43.3127, 21.9195],
    name: T("Завод за трансфузију крви Ниш", "Niš Blood Transfusion Institute", "Zavod za transfuziju krvi Niš"),
    address: "Bulevar dr Zorana Đinđića 48", hours: T("Пн–Пт утром — уточняй", "Mon–Fri mornings (check)", "Pon–pet pre podne — proveri"),
    mapsQuery: "Zavod za transfuziju krvi Niš, Bulevar dr Zorana Đinđića 48",
    note: T("Центр для юга Сербии.", "The centre for southern Serbia.", "Centar za jug Srbije.") },
  { id: "vma", kind: "donation", city: "Beograd", pos: [44.7616, 20.4499],
    name: T("ВМА — Институт за трансфузиологију", "Military Medical Academy, transfusion", "VMA — Institut za transfuziologiju"),
    address: "Crnotravska 17, Banjica", hours: T("Будни утром — уточняй", "Weekday mornings (check)", "Radnim danima pre podne — proveri"),
    mapsQuery: "VMA transfuzija Crnotravska 17 Beograd",
    note: T("Принимает гражданских доноров.", "Accepts civilian donors.", "Prima i civilne davaoce.") },

  // ── Vaccination ──
  { id: "gzzjz", kind: "vaccination", city: "Beograd", pos: [44.8170, 20.4772],
    name: T("Городской институт общественного здоровья", "City Institute of Public Health", "Gradski zavod za javno zdravlje"),
    address: "Bulevar despota Stefana 54a", hours: T("Будни — по записи", "Weekdays, by appointment", "Radnim danima, uz zakazivanje"),
    url: "https://www.zdravlje.org.rs", mapsQuery: "Gradski zavod za javno zdravlje Beograd, Bulevar despota Stefana 54a",
    note: T("Платные прививки для взрослых, в том числе без страховки; путевые прививки; антирабическая служба.", "Paid adult vaccines, including without insurance; travel vaccines; rabies clinic.", "Vakcinacija odraslih uz plaćanje, i bez osiguranja; putne vakcine; antirabična služba.") },
  { id: "dz-stari-grad", kind: "vaccination", city: "Beograd", pos: [44.8162, 20.4568],
    name: T("Дом здравља «Стари град»", "Dom zdravlja Stari grad", "Dom zdravlja „Stari grad”"),
    address: "Obilićev venac 30", hours: T("Пн–Пт 7–20, Сб 7–15", "Mon–Fri 7–20, Sat 7–15", "Pon–pet 7–20, sub 7–15"),
    mapsQuery: "Dom zdravlja Stari grad Obilićev venac 30",
    note: T("По страховке (LBO); бесплатна ли прививка, зависит от программы и показаний. Прививки — у своего терапевта.", "With insurance (LBO); whether a vaccine is free depends on the programme and indication. Ask your GP.", "Uz osiguranje (LBO); da li je vakcina besplatna zavisi od programa i indikacije. Kod izabranog lekara.") },
  { id: "dz-vracar", kind: "vaccination", city: "Beograd", pos: [44.7998, 20.4757],
    name: T("Дом здравља «Врачар»", "Dom zdravlja Vračar", "Dom zdravlja „Vračar”"),
    address: "Kneginje Zorke 15", hours: T("Пн–Пт 7–20, Сб 7–15", "Mon–Fri 7–20, Sat 7–15", "Pon–pet 7–20, sub 7–15"),
    mapsQuery: "Dom zdravlja Vračar Kneginje Zorke 15",
    note: T("По страховке (LBO); бесплатна ли прививка, зависит от программы и показаний.", "With insurance (LBO); whether a vaccine is free depends on the programme and indication.", "Uz osiguranje (LBO); da li je vakcina besplatna zavisi od programa i indikacije.") },
  { id: "dz-novi-beograd", kind: "vaccination", city: "Beograd", pos: [44.8128, 20.4186],
    name: T("Дом здравља «Нови Београд»", "Dom zdravlja Novi Beograd", "Dom zdravlja „Novi Beograd”"),
    address: "Goce Delčeva 30", hours: T("Пн–Пт 7–20, Сб 7–15", "Mon–Fri 7–20, Sat 7–15", "Pon–pet 7–20, sub 7–15"),
    mapsQuery: "Dom zdravlja Novi Beograd Goce Delčeva 30",
    note: T("По страховке (LBO); бесплатна ли прививка, зависит от программы и показаний.", "With insurance (LBO); whether a vaccine is free depends on the programme and indication.", "Uz osiguranje (LBO); da li je vakcina besplatna zavisi od programa i indikacije.") },
  { id: "izjzv", kind: "vaccination", city: "Novi Sad", pos: [45.2520, 19.8165],
    name: T("Институт общественного здоровья Воеводины", "Institute of Public Health of Vojvodina", "Institut za javno zdravlje Vojvodine"),
    address: "Futoška 121", hours: T("Будни — по записи", "Weekdays, by appointment", "Radnim danima, uz zakazivanje"),
    url: "https://www.izjzv.org.rs", mapsQuery: "Institut za javno zdravlje Vojvodine, Futoška 121, Novi Sad",
    note: T("Платные и путевые прививки, консультации.", "Paid and travel vaccines, advice.", "Vakcinacija uz plaćanje i putne vakcine.") },
  { id: "pasterov", kind: "vaccination", city: "Novi Sad", pos: [45.2471, 19.8262],
    name: T("Пастеровский институт Нови-Сад", "Pasteur Institute Novi Sad", "Pasterov zavod Novi Sad"),
    address: "Hajduk Veljkova 1", hours: T("Круглосуточно для экстренных случаев — уточняй", "Emergency service; check hours", "Hitni slučajevi — proveri radno vreme"),
    mapsQuery: "Pasterov zavod Novi Sad",
    note: T("Прививки от бешенства после укусов.", "Rabies shots after bites.", "Vakcina protiv besnila posle ujeda.") },
  { id: "dz-novi-sad", kind: "vaccination", city: "Novi Sad", pos: [45.2446, 19.8425],
    name: T("Дом здравља «Нови Сад»", "Dom zdravlja Novi Sad", "Dom zdravlja „Novi Sad”"),
    address: "Bulevar cara Lazara 75", hours: T("Пн–Пт 7–20", "Mon–Fri 7–20", "Pon–pet 7–20"),
    mapsQuery: "Dom zdravlja Novi Sad Bulevar cara Lazara 75",
    note: T("По страховке (LBO); бесплатна ли прививка, зависит от программы и показаний.", "With insurance (LBO); whether a vaccine is free depends on the programme and indication.", "Uz osiguranje (LBO); da li je vakcina besplatna zavisi od programa i indikacije.") },
  { id: "izjz-nis", kind: "vaccination", city: "Niš", pos: [43.3172, 21.8960],
    name: T("Институт общественного здоровья Ниш", "Institute of Public Health Niš", "Institut za javno zdravlje Niš"),
    address: "Bulevar dr Zorana Đinđića 50", hours: T("Будни — по записи", "Weekdays, by appointment", "Radnim danima, uz zakazivanje"),
    mapsQuery: "Institut za javno zdravlje Niš",
    note: T("Платные и путевые прививки.", "Paid and travel vaccines.", "Vakcine uz plaćanje i putne vakcine.") },
];

export const mapsLink = q => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

// Apply admin corrections (from /api/places) to the built-in list.
// An override with a built-in id replaces that place's non-empty fields;
// hidden: true removes the place; any other id is a new place.
const hasText = v => v && typeof v === "object" ? Object.values(v).some(x => typeof x === "string" && x.trim()) : Boolean(v);
export function mergePlaces(overrides = []) {
  const byId = new Map(overrides.map(o => [o.id, o]));
  const apply = (base, o) => {
    const p = { ...base, edited: true, updatedAt: o.updatedAt, source: o.source, sourceName: o.sourceName };
    for (const k of ["kind", "city", "name", "address", "hours", "note", "phone", "url", "mapsQuery"]) {
      if (hasText(o[k])) p[k] = o[k];
    }
    if (Number.isFinite(o.lat) && Number.isFinite(o.lng)) p.pos = [o.lat, o.lng];
    if (!p.mapsQuery) p.mapsQuery = p.pos ? `${p.pos[0]},${p.pos[1]}` : `${p.address || ""} ${p.city || ""}`.trim();
    return p;
  };
  const builtIn = PLACES
    .map(p => (byId.has(p.id) ? (byId.get(p.id).hidden ? null : apply(p, byId.get(p.id))) : p))
    .filter(Boolean);
  const builtInIds = new Set(PLACES.map(p => p.id));
  const added = overrides
    .filter(o => !builtInIds.has(o.id) && !o.hidden)
    .map(o => apply({ id: o.id, custom: true }, o));
  return [...builtIn, ...added];
}
