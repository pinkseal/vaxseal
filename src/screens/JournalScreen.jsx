import { useState, useRef } from "react";
import { useLang, LangToggle } from "../lib/i18n.jsx";
import { donationStatus } from "../lib/health.js";
import { GroupLabel } from "../components/content.jsx";
import { BLOOD_GROUPS, RED_CELL_CAN_GIVE_TO, bloodGroupName } from "../data/donation.js";
import { chronicConditionsData, vaccinesData } from "../data/vaccines.js";
import { CITIES, cityName } from "../data/places.js";
import { AboutCard } from "../components/brand.jsx";
import { Card, SectionLabel, Button, Icon, Chip, inputCls, formatDate } from "../components/ui.jsx";

export default function JournalScreen({ basic, onChange, vaxRecords, donationRecords, onAddDonationClick, onAddVaccineClick, onSetVaxDate, onDeleteDonation, onDeleteVax, onFullReset, onExport, onImport, onOpenTerms }) {
  const { t, lang } = useLang();
  const [editBlood, setEditBlood] = useState(false);
  const [editingDate, setEditingDate] = useState(null);
  const fileRef = useRef(null);
  const age = Number(basic.age);
  const st = donationStatus(donationRecords, basic.gender);
  const conditions = chronicConditionsData(lang);
  const VACCINES = vaccinesData(lang);
  const vaxLabel = r => (VACCINES.find(v => v.id === r.vaxId) || {}).label || r.label;
  const donTypeLabel = { whole: t.typeWhole, plasma: t.typePlasma, platelets: t.typePlatelets };
  const sortedDon = [...donationRecords].sort((a, b) => String(b.date).localeCompare(String(a.date)));

  return (
    <div className="flex flex-col flex-1 overflow-hidden print-full">
      <div className="flex-1 overflow-auto print-full">
        {/* Logbook header */}
        <div className="px-5 pt-6 pb-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="label">{t.cardSubtitle}</div>
              <h1 className="font-serif text-[26px] font-semibold leading-tight">{t.cardTitle}</h1>
            </div>
            <div className="no-print pt-1"><LangToggle /></div>
          </div>
          <div className="mt-4 bg-white border border-stone-300 rounded-lg overflow-hidden">
            <div className="flex">
              <button onClick={() => setEditBlood(v => !v)} className="w-28 bg-blood-700 text-white flex flex-col items-center justify-center py-4 flex-shrink-0">
                <span className="text-[10px] uppercase tracking-[0.14em] opacity-75">{t.bloodGroup}</span>
                <span className="font-serif text-[34px] font-semibold leading-none mt-1">{basic.bloodGroup || "—"}</span>
                {basic.bloodGroup && <span className="text-[11px] leading-tight mt-1 px-1 text-center opacity-90">{bloodGroupName(basic.bloodGroup, lang)}</span>}
                <span className="text-[11px] opacity-75 mt-1 no-print">{t.edit}</span>
              </button>
              <div className="flex-1 p-3.5 text-[14px] grid grid-cols-2 gap-y-2 gap-x-3">
                <div><div className="text-[11px] text-stone-500">{t.ageLabel}</div><div className="font-medium tabular">{age || "—"} {t.yearsOld}</div></div>
                <div><div className="text-[11px] text-stone-500">{t.genderLabel}</div><div className="font-medium">{basic.gender === "female" ? t.female : basic.gender === "male" ? t.male : "—"}</div></div>
                <div><div className="text-[11px] text-stone-500">{t.donationsTitle}</div><div className="font-medium tabular">{donationRecords.length}</div></div>
                <div><div className="text-[11px] text-stone-500">{t.vaccinationsTitle}</div><div className="font-medium tabular">{vaxRecords.length}</div></div>
              </div>
            </div>
            {editBlood && (
              <div className="border-t border-stone-200 p-3 flex flex-wrap gap-1.5 no-print">
                {BLOOD_GROUPS.map(g => <Chip key={g} active={basic.bloodGroup === g} onClick={() => { onChange({ ...basic, bloodGroup: g }); setEditBlood(false); }} accent="blood"><GroupLabel g={g} /></Chip>)}
                <Chip active={!basic.bloodGroup} onClick={() => { onChange({ ...basic, bloodGroup: "" }); setEditBlood(false); }}>{t.unknown}</Chip>
              </div>
            )}
            {basic.bloodGroup && (
              <div className="border-t border-stone-200 px-3.5 py-2.5 text-[13px] text-stone-600">
                {t.canGiveTo}: <span className="font-medium text-ink tabular">{RED_CELL_CAN_GIVE_TO[basic.bloodGroup].join(", ")}</span>
              </div>
            )}
          </div>
        </div>

        <div className="px-5 pb-8 flex flex-col gap-4">
          {/* Donations */}
          <section>
            <SectionLabel right={<button onClick={onAddDonationClick} className="text-[13px] text-blood-700 font-medium no-print">+ {t.add}</button>}>{t.donationsTitle}</SectionLabel>
            {st.status !== "none" && (
              <div className="text-[13px] text-stone-600 mb-2">
                {st.status === "eligible" ? `${t.eligibleNow}. ${t.eligibleNowNote}` : `${t.eligibleFrom} ${formatDate(st.next.toISOString().slice(0, 10), lang)}`}
              </div>
            )}
            {sortedDon.length === 0 ? <Card tone="ghost" className="text-[14px] text-stone-500 text-center">{t.noDonationRecords}</Card> : (
              <div className="bg-white border border-stone-200 rounded-lg divide-y divide-stone-100">
                {sortedDon.map(r => (
                  <div key={r.id} className="flex items-center gap-3 px-3.5 py-2.5">
                    <Icon name="drop" className="w-4 h-4 text-blood-600 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-[14px] font-medium tabular">{r.date ? formatDate(r.date, lang) : t.dateNotSet}</div>
                      <div className="text-[12px] text-stone-500">{[donTypeLabel[r.type || "whole"], r.center].filter(Boolean).join(" · ")}</div>
                    </div>
                    <button onClick={() => onDeleteDonation(r.id)} aria-label={t.delete} className="text-stone-300 hover:text-blood-600 no-print"><Icon name="close" className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Vaccinations */}
          <section>
            <SectionLabel right={<button onClick={onAddVaccineClick} className="text-[13px] text-pine-700 font-medium no-print">+ {t.add}</button>}>{t.vaccinationsTitle}</SectionLabel>
            {vaxRecords.length === 0 ? <Card tone="ghost" className="text-[14px] text-stone-500 text-center">{t.emptyVaxRecords}</Card> : (
              <div className="bg-white border border-stone-200 rounded-lg divide-y divide-stone-100">
                {vaxRecords.map(r => (
                  <div key={r.id} className="flex items-center gap-3 px-3.5 py-2.5">
                    <Icon name="syringe" className="w-4 h-4 text-pine-600 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-[14px] font-medium">{vaxLabel(r)}{r.auto && <span className="text-[11px] text-stone-400 font-normal ml-1.5">{t.markedInQuiz}</span>}</div>
                      {editingDate === r.id ? (
                        <div className="flex items-center gap-2 mt-1">
                          <input type="date" value={r.date || ""} autoFocus onChange={e => onSetVaxDate(r.id, e.target.value)} className="text-[13px] border border-stone-300 rounded px-2 py-1" />
                          <button onClick={() => setEditingDate(null)} className="text-[13px] font-medium">{t.done}</button>
                        </div>
                      ) : (
                        <button onClick={() => setEditingDate(r.id)} className="text-[12px] text-stone-500 hover:text-ink tabular">
                          {r.date ? formatDate(r.date, lang) : t.dateNotSet}{r.clinic ? ` · ${r.clinic}` : ""} <span className="no-print underline decoration-dotted">{t.edit.toLowerCase()}</span>
                        </button>
                      )}
                    </div>
                    <button onClick={() => onDeleteVax(r.id)} aria-label={t.delete} className="text-stone-300 hover:text-blood-600 no-print"><Icon name="close" className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Chronic conditions */}
          <section>
            <SectionLabel>{t.conditionsTitle}</SectionLabel>
            <p className="text-[13px] text-stone-500 -mt-1 mb-2">{t.conditionsHint}</p>
            <div className="flex flex-col gap-1.5">
              {conditions.map(c => {
                const on = !!basic.chronic?.[c.key];
                return (
                  <div key={c.key} className={`border rounded-lg ${on ? "border-stone-400 bg-white" : "border-stone-200 bg-white/60"}`}>
                    <button onClick={() => onChange({ ...basic, chronic: { ...basic.chronic, [c.key]: !on } })} className="w-full flex items-center gap-3 px-3.5 py-2.5 text-left">
                      <span className={`w-4 h-4 rounded border flex items-center justify-center ${on ? "bg-ink border-ink text-paper" : "border-stone-400"}`}>{on && <Icon name="check" className="w-3 h-3" strokeWidth={3} />}</span>
                      <span className="text-[14px] flex-1">{c.label}</span>
                    </button>
                    {on && (
                      <div className="px-3.5 pb-3 text-[13px] leading-relaxed flex flex-col gap-1">
                        <div><span className="font-semibold text-blood-700">{t.impactDon}: </span><span className="text-stone-700">{c.donNote}</span></div>
                        <div><span className="font-semibold text-pine-700">{t.impactVax}: </span><span className="text-stone-700">{c.vaxNote}</span></div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <section>
            <SectionLabel>{t.allergiesTitle}</SectionLabel>
            <input value={basic.allergies || ""} onChange={e => onChange({ ...basic, allergies: e.target.value })} placeholder={t.allergiesPlaceholder} className={inputCls} />
          </section>
          <section>
            <SectionLabel>{t.notesTitle}</SectionLabel>
            <textarea rows={3} value={basic.notes || ""} onChange={e => onChange({ ...basic, notes: e.target.value })} placeholder={t.notesPlaceholder} className={inputCls} />
          </section>

          <section className="no-print">
            <SectionLabel>{t.cityLabel}</SectionLabel>
            <div className="flex flex-wrap gap-1.5">
              {CITIES.map(c => <Chip key={c.id} active={basic.city === c.id} onClick={() => onChange({ ...basic, city: c.id })}>{cityName(c.id, lang)}</Chip>)}
            </div>
          </section>

          <section className="no-print">
            <SectionLabel>{t.backupTitle}</SectionLabel>
            <p className="text-[13px] text-stone-600 mb-3">{t.backupHint}</p>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={onExport}><Icon name="download" className="w-4 h-4" />{t.exportData}</Button>
              <Button variant="outline" className="flex-1" onClick={() => fileRef.current?.click()}><Icon name="upload" className="w-4 h-4" />{t.importData}</Button>
            </div>
            <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" aria-hidden="true" tabIndex={-1}
              onChange={e => { const f = e.target.files?.[0]; e.target.value = ""; onImport(f); }} />
          </section>

          <div className="flex flex-col gap-2 no-print mt-2">
            <Button variant="outline" onClick={() => window.print()}><Icon name="print" className="w-4 h-4" />{t.printCard}</Button>
            <button onClick={() => { if (window.confirm(t.resetConfirm)) onFullReset(); }} className="text-[13px] text-blood-600 py-2">{t.resetBtn}</button>
          </div>
          <div className="no-print"><AboutCard /></div>
          <p className="text-[12px] text-stone-500 text-center">{t.disclaimer}</p>
          <button onClick={onOpenTerms} className="text-[12px] text-pine-700 underline underline-offset-2 self-center no-print">{t.termsTitle}</button>
        </div>
      </div>
    </div>
  );
}
