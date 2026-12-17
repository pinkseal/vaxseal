import { useState } from "react";
import { useLang } from "../lib/i18n.jsx";
import { vaccinesData } from "../data/vaccines.js";
import { makeCalendarLink, makeGoogleCalendarLink, makeIcsUrl, prefersIcs } from "../lib/health.js";
import { Sheet, Field, inputCls, Button, Chip, Icon, formatDate } from "./ui.jsx";

const today = () => new Date().toISOString().slice(0, 10);

export function AddDonationSheet({ onClose, onAdd }) {
  const { t } = useLang();
  const [date, setDate] = useState(today());
  const [center, setCenter] = useState("");
  const [type, setType] = useState("whole");
  return (
    <Sheet title={t.logDonation} onClose={onClose}
      footer={<Button className="w-full" onClick={() => { onAdd({ date, center, type }); onClose(); }} disabled={!date}>{t.save}</Button>}>
      <Field group label={t.donationType}>
        <div className="flex flex-wrap gap-1.5">
          {[["whole", t.typeWhole], ["plasma", t.typePlasma], ["platelets", t.typePlatelets]].map(([v, l]) => (
            <Chip key={v} active={type === v} onClick={() => setType(v)} accent="blood">{l}</Chip>
          ))}
        </div>
      </Field>
      <Field label={t.date}><input type="date" max={today()} value={date} onChange={e => setDate(e.target.value)} className={inputCls} /></Field>
      <Field label={t.placeOptional}><input type="text" value={center} onChange={e => setCenter(e.target.value)} placeholder="Institut za transfuziju krvi Srbije" className={inputCls} /></Field>
    </Sheet>
  );
}

export function AddVaccineSheet({ onClose, onAdd }) {
  const { t, lang } = useLang();
  const VACCINES = vaccinesData(lang);
  const [vaxId, setVaxId] = useState("");
  const [date, setDate] = useState("");
  const [clinic, setClinic] = useState("");
  return (
    <Sheet title={t.addVaccineTitle} onClose={onClose}
      footer={<Button className="w-full" disabled={!vaxId} onClick={() => { onAdd(vaxId, date, clinic); onClose(); }}>{t.addAsDone}</Button>}>
      <Field label={t.whichVaccine}>
        <select value={vaxId} onChange={e => setVaxId(e.target.value)} className={inputCls}>
          <option value="">{t.choose}</option>
          {VACCINES.map(v => <option key={v.id} value={v.id}>{v.label}</option>)}
        </select>
      </Field>
      <Field label={t.whenDone}><input type="date" value={date} onChange={e => setDate(e.target.value)} className={inputCls} /></Field>
      <Field label={t.placeOptional}><input type="text" value={clinic} onChange={e => setClinic(e.target.value)} placeholder={t.placePlaceholder} className={inputCls} /></Field>
    </Sheet>
  );
}

export function AddPlanSheet({ onClose, onAdd, initialType = "vaccine" }) {
  const { t, lang } = useLang();
  const VACCINES = vaccinesData(lang);
  const [type, setType] = useState(initialType);
  const [vaxId, setVaxId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [clinic, setClinic] = useState("");
  const valid = date && (type === "donation" || vaxId);
  const accent = type === "donation" ? "blood" : "pine";
  return (
    <Sheet title={t.addPlanTitle} onClose={onClose}
      footer={<Button accent={accent} className="w-full" disabled={!valid} onClick={() => { onAdd({ type, vaxId: type === "vaccine" ? vaxId : null, date, time, clinic }); onClose(); }}>{t.schedule}</Button>}>
      <div className="flex gap-1.5">
        <Chip active={type === "donation"} onClick={() => setType("donation")} accent="blood">{t.planDonTab}</Chip>
        <Chip active={type === "vaccine"} onClick={() => setType("vaccine")} accent="pine">{t.planVaxTab}</Chip>
      </div>
      {type === "vaccine" && (
        <Field label={t.whichVaccine}>
          <select value={vaxId} onChange={e => setVaxId(e.target.value)} className={inputCls}>
            <option value="">{t.choose}</option>
            {VACCINES.map(v => <option key={v.id} value={v.id}>{v.label}</option>)}
          </select>
        </Field>
      )}
      <div className="flex gap-2">
        <div className="flex-1"><Field label={t.date}><input type="date" value={date} onChange={e => setDate(e.target.value)} className={inputCls} /></Field></div>
        <div className="w-32"><Field label={t.time}><input type="time" value={time} onChange={e => setTime(e.target.value)} className={inputCls} /></Field></div>
      </div>
      <Field label={t.placeOptional}><input type="text" value={clinic} onChange={e => setClinic(e.target.value)} placeholder={t.placePlaceholder} className={inputCls} /></Field>
    </Sheet>
  );
}

export function PlanCard({ plan, onComplete, onDelete }) {
  const { t, lang } = useLang();
  const VACCINES = vaccinesData(lang);
  const label = plan.type === "donation" ? t.donationSingle : ((VACCINES.find(v => v.id === plan.vaxId) || {}).label || plan.label);
  const isPast = plan.date && new Date(plan.date + "T23:59") < new Date();
  return (
    <div className={`border rounded-lg p-3.5 bg-white ${isPast ? "border-amber-300" : "border-stone-200"}`}>
      <div className="flex items-start gap-3">
        <span className={`w-9 h-9 rounded-md flex items-center justify-center flex-shrink-0 ${plan.type === "donation" ? "bg-blood-50 text-blood-700" : "bg-pine-50 text-pine-700"}`}>
          <Icon name={plan.type === "donation" ? "drop" : "syringe"} className="w-[18px] h-[18px]" />
        </span>
        <div className="flex-1 min-w-0">
          <div className="text-[15px] font-medium">{label}</div>
          <div className="text-[13px] text-stone-600 tabular">{formatDate(plan.date, lang, { weekday: "short", day: "numeric", month: "long" })}{plan.time ? `, ${plan.time}` : ""}</div>
          {plan.clinic && <div className="text-[13px] text-stone-500">{plan.clinic}</div>}
          {isPast && <div className="text-[13px] text-amber-700 font-medium mt-1">{t.datePast}</div>}
          <div className="flex gap-3 mt-2 flex-wrap text-[13px]">
            <button onClick={() => onComplete(plan.id)} className="font-medium text-ink underline underline-offset-2">{t.went}</button>
            {prefersIcs()
              ? <a href={makeIcsUrl(plan, label)} className="text-stone-600 underline underline-offset-2">{t.toCalendar}</a>
              : <>
                  <a href={makeGoogleCalendarLink(plan, label)} target="_blank" rel="noopener noreferrer" className="text-stone-600 underline underline-offset-2">{t.toCalendar}</a>
                  <a href={makeCalendarLink(plan, label)} download={`vaxseal-${plan.id}.ics`} className="text-stone-400 underline underline-offset-2">.ics</a>
                </>}
            <button onClick={() => onDelete(plan.id)} className="text-stone-400 hover:text-blood-600">{t.delete}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
