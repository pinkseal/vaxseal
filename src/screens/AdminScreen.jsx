import { useState } from "react";
import { useLang, LangToggle, LANGS, LANG_LABEL, tx } from "../lib/i18n.jsx";
import { adminVerify, adminSave, adminDelete, adminSavePlace, adminDeletePlace } from "../lib/api.js";
import { CITIES, PLACES, cityName } from "../data/places.js";
import { Card, SectionLabel, Button, Field, inputCls, Chip, Icon, formatDate } from "../components/ui.jsx";

const EMPTY = {
  id: "", category: "donation", source: "redcross", sourceName: "", city: "",
  title: { ru: "", en: "", sr: "" }, text: { ru: "", en: "", sr: "" },
  link: "", date: "", until: "", place: "", coords: "",
};

function parseCoords(s) {
  const m = String(s || "").match(/(-?\d+(?:\.\d+)?)\s*[,; ]\s*(-?\d+(?:\.\d+)?)/);
  if (!m) return {};
  const lat = parseFloat(m[1]), lng = parseFloat(m[2]);
  return Math.abs(lat) <= 90 && Math.abs(lng) <= 180 ? { lat, lng } : {};
}

const SOURCE_OPTIONS = [["redcross", "srcRedCross"], ["doctor", "srcDoctor"], ["domzdravlja", "srcDomZdravlja"], ["itks", "srcItks"], ["institute", "srcInstitute"], ["partner", "srcPartner"], ["other", "srcOther"]];

function SourcePicker({ value, name, onValue, onName, label }) {
  const { t } = useLang();
  return (
    <Field group label={label || t.source}>
      <div className="flex flex-wrap gap-1.5 mb-2">
        {SOURCE_OPTIONS.map(([v, k]) => <Chip key={v} active={value === v} onClick={() => onValue(v)}>{t[k]}</Chip>)}
      </div>
      <input value={name} onChange={e => onName(e.target.value)} placeholder="Crveni krst Novi Sad / dr Petrović, DZ Vračar" className={inputCls} />
    </Field>
  );
}

function LangTabs({ tab, setTab, filled }) {
  return (
    <div className="flex gap-1 mb-2">
      {LANGS.map(l => (
        <button key={l} type="button" onClick={() => setTab(l)} className={`px-3 py-1 rounded-md text-[13px] font-medium border ${tab === l ? "bg-ink text-paper border-ink" : "border-stone-300 text-stone-600"}`}>
          {LANG_LABEL[l]}{filled(l) ? " •" : ""}
        </button>
      ))}
    </div>
  );
}

function Editor({ initial, onSave, onCancel, busy }) {
  const { t } = useLang();
  const [f, setF] = useState(initial);
  const [tab, setTab] = useState("ru");
  const set = (k, v) => setF(p => ({ ...p, [k]: v }));
  const setL = (k, v) => setF(p => ({ ...p, [k]: { ...p[k], [tab]: v } }));
  const hasContent = LANGS.some(l => f.title[l]?.trim() || f.text[l]?.trim());
  return (
    <Card className="flex flex-col gap-3.5">
      <div className="font-serif text-[18px] font-semibold">{f.id ? t.editRec : t.newRec}</div>
      <Field group label={t.category}>
        <div className="flex flex-wrap gap-1.5">
          {[["donation", t.catDonation, "blood"], ["mobile", t.catMobile, "blood"], ["vaccination", t.catVaccination, "pine"]].map(([v, l, a]) => (
            <Chip key={v} active={f.category === v} onClick={() => set("category", v)} accent={a}>{l}</Chip>
          ))}
        </div>
      </Field>
      <SourcePicker value={f.source} name={f.sourceName} onValue={v => set("source", v)} onName={v => set("sourceName", v)} />
      <Field label={t.city}>
        <select value={f.city} onChange={e => set("city", e.target.value)} className={inputCls}>
          <option value="">{t.allCities}</option>
          {CITIES.map(c => <option key={c.id} value={c.id}>{c.id}</option>)}
        </select>
      </Field>
      <div>
        <LangTabs tab={tab} setTab={setTab} filled={l => f.title[l] || f.text[l]} />
        <div className="flex flex-col gap-2">
          <Field label={t.titleField}><input value={f.title[tab]} onChange={e => setL("title", e.target.value)} className={inputCls} /></Field>
          <Field label={t.textField} hint={t.langHint}><textarea rows={4} value={f.text[tab]} onChange={e => setL("text", e.target.value)} className={inputCls} /></Field>
        </div>
      </div>
      <Field label={t.link}><input type="url" value={f.link} onChange={e => set("link", e.target.value)} placeholder="https://…" className={inputCls} /></Field>
      <div className="flex gap-2">
        <div className="flex-1"><Field label={t.eventDate}><input type="date" value={f.date} onChange={e => set("date", e.target.value)} className={inputCls} /></Field></div>
        <div className="flex-1"><Field label={t.showUntil}><input type="date" value={f.until} onChange={e => set("until", e.target.value)} className={inputCls} /></Field></div>
      </div>
      {f.category === "mobile" && (
        <>
          <Field label={t.where}><input value={f.place} onChange={e => set("place", e.target.value)} placeholder="TC Ušće, 2. sprat" className={inputCls} /></Field>
          <Field label={t.coords} hint={t.coordsHint}><input value={f.coords} onChange={e => set("coords", e.target.value)} placeholder="44.8160, 20.4365" className={inputCls} /></Field>
        </>
      )}
      <div className="flex gap-2">
        <Button accent="ink" disabled={!hasContent || busy} onClick={() => onSave(f)} className="flex-1">{f.id ? t.saveChanges : t.publish}</Button>
        {onCancel && <Button variant="outline" onClick={onCancel}>{t.cancel}</Button>}
      </div>
    </Card>
  );
}

const EMPTY_I18N = { ru: "", en: "", sr: "" };
const EMPTY_PLACE = {
  id: "", hidden: false, kind: "donation", city: "Beograd",
  name: { ...EMPTY_I18N }, hours: { ...EMPTY_I18N }, note: { ...EMPTY_I18N },
  address: "", phone: "", url: "", mapsQuery: "", coords: "", source: "redcross", sourceName: "",
};
const placeToForm = p => ({
  ...EMPTY_PLACE, ...p,
  name: { ...EMPTY_I18N, ...(p.name || {}) }, hours: { ...EMPTY_I18N, ...(p.hours || {}) }, note: { ...EMPTY_I18N, ...(p.note || {}) },
  coords: p.pos ? `${p.pos[0]}, ${p.pos[1]}` : "",
  source: p.source || "redcross", sourceName: p.sourceName || "",
});

function PlaceEditor({ initial, isBuiltIn, hasOverride, onSave, onReset, onDelete, onCancel, busy }) {
  const { t } = useLang();
  const [f, setF] = useState(initial);
  const [tab, setTab] = useState("ru");
  const set = (k, v) => setF(p => ({ ...p, [k]: v }));
  const setL = (k, v) => setF(p => ({ ...p, [k]: { ...p[k], [tab]: v } }));
  const hasName = LANGS.some(l => f.name[l]?.trim());
  return (
    <Card className="flex flex-col gap-3.5">
      <div className="font-serif text-[18px] font-semibold">{f.id ? t.editPlace : t.newPlace}</div>
      <Field group label={t.category}>
        <div className="flex flex-wrap gap-1.5">
          {[["donation", t.catDonation, "blood"], ["mobile", t.catMobile, "blood"], ["vaccination", t.catVaccination, "pine"]].map(([v, l, a]) => (
            <Chip key={v} active={f.kind === v} onClick={() => set("kind", v)} accent={a}>{l}</Chip>
          ))}
        </div>
      </Field>
      <Field label={t.city}>
        <select value={f.city} onChange={e => set("city", e.target.value)} className={inputCls}>
          {CITIES.map(c => <option key={c.id} value={c.id}>{c.id}</option>)}
        </select>
      </Field>
      <div>
        <LangTabs tab={tab} setTab={setTab} filled={l => f.name[l] || f.hours[l] || f.note[l]} />
        <div className="flex flex-col gap-2">
          <Field label={t.placeName}><input value={f.name[tab]} onChange={e => setL("name", e.target.value)} className={inputCls} /></Field>
          <Field label={t.hoursField}><input value={f.hours[tab]} onChange={e => setL("hours", e.target.value)} placeholder="Pon–pet 7–19, sub 8–15" className={inputCls} /></Field>
          <Field label={t.noteField} hint={t.langHint}><textarea rows={3} value={f.note[tab]} onChange={e => setL("note", e.target.value)} className={inputCls} /></Field>
        </div>
      </div>
      <Field label={t.addressField}><input value={f.address} onChange={e => set("address", e.target.value)} className={inputCls} /></Field>
      <div className="flex gap-2">
        <div className="flex-1"><Field label={t.phoneField}><input type="tel" value={f.phone} onChange={e => set("phone", e.target.value)} placeholder="+381 11 …" className={inputCls} /></Field></div>
        <div className="flex-1"><Field label={t.websiteField}><input type="url" value={f.url} onChange={e => set("url", e.target.value)} placeholder="https://…" className={inputCls} /></Field></div>
      </div>
      <Field label={t.coords} hint={t.coordsHint}><input value={f.coords} onChange={e => set("coords", e.target.value)} placeholder="44.7993, 20.4697" className={inputCls} /></Field>
      <Field label={t.mapsQueryField}><input value={f.mapsQuery} onChange={e => set("mapsQuery", e.target.value)} className={inputCls} /></Field>
      <SourcePicker label={t.infoSource} value={f.source} name={f.sourceName} onValue={v => set("source", v)} onName={v => set("sourceName", v)} />
      <label className="flex items-center gap-2 text-[14px]">
        <input type="checkbox" checked={f.hidden} onChange={e => set("hidden", e.target.checked)} className="w-4 h-4 accent-blood-600" />
        {t.hidePlace}
      </label>
      {!hasName && <div className="text-[13px] text-stone-500">{t.placeNameRequired}</div>}
      <div className="flex gap-2">
        <Button accent="ink" disabled={!hasName || busy} onClick={() => onSave(f)} className="flex-1">{t.saveChanges}</Button>
        <Button variant="outline" onClick={onCancel}>{t.cancel}</Button>
      </div>
      {isBuiltIn && hasOverride && <button onClick={onReset} className="text-[13px] text-blood-600 self-start">{t.resetPlace}</button>}
      {!isBuiltIn && f.id && <button onClick={onDelete} className="text-[13px] text-blood-600 self-start">{t.delete}</button>}
    </Card>
  );
}

function PlacesAdmin({ password, mode, places, placeOverrides, onPlacesChange }) {
  const { t, lang } = useLang();
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [city, setCity] = useState("Beograd");
  const builtInIds = new Set(PLACES.map(p => p.id));
  const overrideById = new Map(placeOverrides.map(o => [o.id, o]));
  // Hidden places are not in `places`, so list them from the overrides as well.
  const hiddenBuiltIns = PLACES.filter(p => overrideById.get(p.id)?.hidden).map(p => ({ ...p, ...overrideById.get(p.id), pos: p.pos, hiddenRow: true }));
  const hiddenCustom = placeOverrides.filter(o => o.hidden && !builtInIds.has(o.id)).map(o => ({ ...o, hiddenRow: true }));
  const rows = [...places, ...hiddenBuiltIns, ...hiddenCustom].filter(p => !p.city || p.city === city);
  const kindLabel = { donation: t.catDonation, vaccination: t.catVaccination, mobile: t.catMobile };

  const run = async fn => {
    setBusy(true); setError("");
    try { onPlacesChange(await fn()); setEditing(null); } catch { setError(t.errorSaving); }
    setBusy(false);
  };
  const save = f => {
    const { coords, ...rest } = f;
    const item = { ...rest, ...parseCoords(coords) };
    return run(() => adminSavePlace(item, password, mode));
  };
  const reset = id => { if (window.confirm(t.resetPlaceConfirm)) run(() => adminDeletePlace(id, password, mode)); };
  const del = id => { if (window.confirm(t.deleteConfirm)) run(() => adminDeletePlace(id, password, mode)); };
  const open = p => {
    const o = overrideById.get(p.id);
    setEditing({ form: placeToForm({ ...p, ...(o ? { hidden: o.hidden, source: o.source, sourceName: o.sourceName } : {}) }), isBuiltIn: builtInIds.has(p.id), hasOverride: Boolean(o) });
  };

  if (editing) {
    return <PlaceEditor key={editing.form.id || "new"} initial={editing.form} isBuiltIn={editing.isBuiltIn} hasOverride={editing.hasOverride} busy={busy}
      onSave={save} onReset={() => reset(editing.form.id)} onDelete={() => del(editing.form.id)} onCancel={() => setEditing(null)} />;
  }
  return (
    <>
      <Button accent="ink" onClick={() => setEditing({ form: { ...placeToForm({}), city }, isBuiltIn: false, hasOverride: false })}><Icon name="plus" className="w-4 h-4" />{t.newPlace}</Button>
      {error && <div className="text-[13px] text-blood-700">{error}</div>}
      <div className="flex gap-1.5">
        {CITIES.map(c => (
          <button key={c.id} onClick={() => setCity(c.id)} className={`px-2.5 py-1 rounded-md text-[12px] font-medium border ${city === c.id ? "bg-ink text-paper border-ink" : "bg-white border-stone-300 text-stone-700"}`}>{cityName(c.id, lang)}</button>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        {rows.map(p => {
          const o = overrideById.get(p.id);
          return (
            <button key={p.id} onClick={() => open(p)} className={`text-left bg-white border border-stone-200 rounded-lg p-3.5 hover:border-stone-400 ${p.hiddenRow ? "opacity-60" : ""}`}>
              <div className="text-[11px] uppercase tracking-wider text-stone-500 font-semibold">
                {kindLabel[p.kind]}
                {p.hiddenRow ? ` · ${t.hiddenBadge}` : !builtInIds.has(p.id) ? ` · ${t.customBadge}` : o ? ` · ${t.editedBadge}` : ""}
              </div>
              <div className="text-[15px] font-medium mt-0.5">{tx(p.name, lang)}</div>
              <div className="text-[13px] text-stone-500">{[p.address, tx(p.hours, lang)].filter(Boolean).join(" · ")}</div>
              {o?.updatedAt && <div className="text-[12px] text-stone-400 mt-1">{t.updatedOn} {formatDate(o.updatedAt.slice(0, 10), lang)}{o.sourceName ? ` · ${o.sourceName}` : ""}</div>}
            </button>
          );
        })}
      </div>
    </>
  );
}

export default function AdminScreen({ recMode, recItems, onItemsChange, places, placeOverrides, onPlacesChange, onExit }) {
  const { t, lang } = useLang();
  const [password, setPassword] = useState(() => sessionStorage.getItem("vaxseal-admin") || "");
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [section, setSection] = useState("recs");

  const login = async () => {
    setError("");
    try {
      const ok = await adminVerify(password, recMode);
      if (ok) { setAuthed(true); sessionStorage.setItem("vaxseal-admin", password); }
      else setError(t.wrongPassword);
    } catch { setError(t.wrongPassword); }
  };

  const save = async f => {
    setBusy(true); setError("");
    const { coords, ...rest } = f;
    const item = { ...rest, ...parseCoords(coords) };
    try {
      onItemsChange(await adminSave(item, password, recMode));
      setEditing(null);
    } catch { setError(t.errorSaving); }
    setBusy(false);
  };

  const remove = async id => {
    if (!window.confirm(t.deleteConfirm)) return;
    try { onItemsChange(await adminDelete(id, password, recMode)); } catch { setError(t.errorSaving); }
  };

  const toForm = r => ({ ...EMPTY, ...r, title: { ...EMPTY.title, ...(r.title || {}) }, text: { ...EMPTY.text, ...(r.text || {}) }, coords: Number.isFinite(r.lat) ? `${r.lat}, ${r.lng}` : "" });
  const catLabel = { donation: t.catDonation, vaccination: t.catVaccination, mobile: t.catMobile };

  return (
    <div className="min-h-[100dvh] bg-paper max-w-md mx-auto px-5 pt-6 pb-10 flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <button onClick={onExit} className="text-[14px] text-stone-500 inline-flex items-center gap-1"><Icon name="back" className="w-4 h-4" />{t.backToApp}</button>
        <LangToggle />
      </div>
      <div>
        <div className="label">{t.adminSubtitle}</div>
        <h1 className="font-serif text-[26px] font-semibold">{t.adminTitle}</h1>
      </div>

      {recMode === "unconfigured" && <Card tone="amber" className="text-[14px]">{t.adminNotConfigured}</Card>}
      {recMode === "local" && <Card tone="amber" className="text-[14px]">{t.adminLocalMode}</Card>}

      {!authed ? (
        recMode !== "unconfigured" && (
          <Card className="flex flex-col gap-3">
            <Field label={t.password}>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === "Enter" && login()} className={inputCls} autoComplete="current-password" />
            </Field>
            {error && <div className="text-[13px] text-blood-700">{error}</div>}
            <Button accent="ink" onClick={login} disabled={!password && recMode !== "local"}>{t.signIn}</Button>
          </Card>
        )
      ) : (
        <>
          <div className="flex gap-1.5">
            {[["recs", t.adminTabRecs], ["places", t.adminTabPlaces]].map(([id, l]) => (
              <Chip key={id} active={section === id} onClick={() => setSection(id)} accent="pine">{l}</Chip>
            ))}
          </div>
          {section === "places" && <PlacesAdmin password={password} mode={recMode} places={places} placeOverrides={placeOverrides} onPlacesChange={onPlacesChange} />}
          {section === "recs" && <>
          {editing
            ? <Editor key={editing.id || "new"} initial={editing} busy={busy} onSave={save} onCancel={() => setEditing(null)} />
            : <Button accent="ink" onClick={() => setEditing({ ...EMPTY })}><Icon name="plus" className="w-4 h-4" />{t.newRec}</Button>}
          {error && <div className="text-[13px] text-blood-700">{error}</div>}
          <section>
            <SectionLabel>{t.entries} · {recItems.length}</SectionLabel>
            {recItems.length === 0 ? <Card tone="ghost" className="text-[14px] text-stone-500 text-center">{t.noEntries}</Card> : (
              <div className="flex flex-col gap-2">
                {recItems.map(r => (
                  <div key={r.id} className="bg-white border border-stone-200 rounded-lg p-3.5">
                    <div className="text-[11px] uppercase tracking-wider text-stone-500 font-semibold">
                      {catLabel[r.category]} · {r.city ? cityName(r.city, lang) : t.allCities}{r.date ? ` · ${formatDate(r.date, lang)}` : ""}
                    </div>
                    <div className="text-[15px] font-medium mt-0.5">{tx(r.title, lang) || tx(r.text, lang).slice(0, 80)}</div>
                    <div className="flex gap-4 mt-2 text-[13px]">
                      <button onClick={() => setEditing(toForm(r))} className="font-medium underline underline-offset-2">{t.edit}</button>
                      <button onClick={() => remove(r.id)} className="text-blood-600">{t.delete}</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
          </>}
          <button onClick={() => { sessionStorage.removeItem("vaxseal-admin"); setAuthed(false); setPassword(""); }} className="text-[13px] text-stone-500 self-start">{t.signOut}</button>
        </>
      )}
    </div>
  );
}
