import { useState } from "react";
import { useLang, LangToggle, LANGS, LANG_LABEL, tx } from "../lib/i18n.jsx";
import { adminVerify, adminSave, adminDelete } from "../lib/api.js";
import { CITIES, cityName } from "../data/places.js";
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
      <Field group label={t.source}>
        <div className="flex flex-wrap gap-1.5 mb-2">
          {[["redcross", t.srcRedCross], ["itks", t.srcItks], ["domzdravlja", t.srcDomZdravlja], ["institute", t.srcInstitute], ["other", t.srcOther]].map(([v, l]) => (
            <Chip key={v} active={f.source === v} onClick={() => set("source", v)}>{l}</Chip>
          ))}
        </div>
        <input value={f.sourceName} onChange={e => set("sourceName", e.target.value)} placeholder="Crveni krst Novi Sad / Dom zdravlja Vračar" className={inputCls} />
      </Field>
      <Field label={t.city}>
        <select value={f.city} onChange={e => set("city", e.target.value)} className={inputCls}>
          <option value="">{t.allCities}</option>
          {CITIES.map(c => <option key={c.id} value={c.id}>{c.id}</option>)}
        </select>
      </Field>
      <div>
        <div className="flex gap-1 mb-2">
          {LANGS.map(l => (
            <button key={l} onClick={() => setTab(l)} className={`px-3 py-1 rounded-md text-[13px] font-medium border ${tab === l ? "bg-ink text-paper border-ink" : "border-stone-300 text-stone-600"}`}>
              {LANG_LABEL[l]}{(f.title[l] || f.text[l]) ? " •" : ""}
            </button>
          ))}
        </div>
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

export default function AdminScreen({ recMode, recItems, onItemsChange, onExit }) {
  const { t, lang } = useLang();
  const [password, setPassword] = useState(() => sessionStorage.getItem("vaxseal-admin") || "");
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);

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
          <button onClick={() => { sessionStorage.removeItem("vaxseal-admin"); setAuthed(false); setPassword(""); }} className="text-[13px] text-stone-500 self-start">{t.signOut}</button>
        </>
      )}
    </div>
  );
}
