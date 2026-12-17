import { useRef } from "react";
import { useLang, LangToggle } from "../lib/i18n.jsx";
import { BLOOD_GROUPS } from "../data/donation.js";
import { GroupLabel } from "../components/content.jsx";
import { CITIES, cityName } from "../data/places.js";
import { Button, Chip, Field, inputCls, Icon } from "../components/ui.jsx";
import { BrandMark, Logo, PartnersStrip } from "../components/brand.jsx";

export function WelcomeScreen({ onStart, onOpenTerms, onImport }) {
  const { t } = useLang();
  const fileRef = useRef(null);
  return (
    <div className="min-h-[100dvh] bg-paper flex flex-col max-w-md mx-auto px-6 pt-6 pb-8">
      <div className="flex justify-between items-center">
        <BrandMark />
        <LangToggle />
      </div>
      <div className="flex-1 flex flex-col justify-center py-10">
        <Logo size={112} className="-ml-2 mb-6" />
        <div className="label mb-3">{t.welcomeKicker}</div>
        <h1 className="font-serif text-[34px] leading-[1.1] font-semibold text-ink mb-4">{t.welcomeTitle}</h1>
        <p className="text-[16px] text-stone-600 leading-relaxed">{t.welcomeLine1}</p>
      </div>
      <Button onClick={onStart} className="w-full py-3.5 text-[15px]">{t.start}</Button>
      <p className="text-[13px] text-stone-500 mt-3 text-center">{t.noSignup}</p>
      <p className="text-[12px] text-stone-500 mt-2 text-center">
        {t.termsAccept} <button onClick={onOpenTerms} className="text-pine-700 underline underline-offset-2">{t.termsLinkShort}</button>
      </p>
      <button onClick={() => fileRef.current?.click()} className="text-[13px] text-pine-700 mt-3 self-center inline-flex items-center gap-1"><Icon name="upload" className="w-4 h-4" />{t.restoreFromFile}</button>
      <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" aria-hidden="true" tabIndex={-1}
        onChange={e => { const f = e.target.files?.[0]; e.target.value = ""; onImport(f); }} />
      <PartnersStrip className="mt-6 pt-5 border-t border-stone-200" />
    </div>
  );
}

export function BasicScreen({ data, onChange, onNext, onBack }) {
  const { t, lang } = useLang();
  const valid = data.age && data.city && data.gender;
  return (
    <div className="min-h-[100dvh] bg-paper flex flex-col max-w-md mx-auto px-6 pt-6 pb-8">
      <div className="flex justify-between items-center mb-6">
        <button onClick={onBack} className="text-[14px] text-stone-500 inline-flex items-center gap-1"><Icon name="back" className="w-4 h-4" />{t.back}</button>
        <LangToggle />
      </div>
      <h1 className="font-serif text-[28px] font-semibold leading-tight">{t.basicTitle}</h1>
      <p className="text-[15px] text-stone-600 mt-1 mb-6">{t.basicSubtitle}</p>
      <div className="flex flex-col gap-5">
        <Field label={t.ageLabel}>
          <input type="number" inputMode="numeric" min={14} max={100} value={data.age} onChange={e => onChange({ ...data, age: e.target.value })} placeholder={t.agePlaceholder} className={inputCls} />
        </Field>
        <Field group label={t.genderLabel}>
          <div className="flex gap-1.5">
            <Chip active={data.gender === "female"} onClick={() => onChange({ ...data, gender: "female" })}>{t.female}</Chip>
            <Chip active={data.gender === "male"} onClick={() => onChange({ ...data, gender: "male" })}>{t.male}</Chip>
          </div>
        </Field>
        <Field group label={t.cityLabel}>
          <div className="flex flex-wrap gap-1.5">
            {CITIES.map(c => <Chip key={c.id} active={data.city === c.id} onClick={() => onChange({ ...data, city: c.id })}>{cityName(c.id, lang)}</Chip>)}
          </div>
        </Field>
        <Field group label={t.bloodGroupLabel} hint={t.bloodGroupHint}>
          <div className="flex flex-wrap gap-1.5">
            {BLOOD_GROUPS.map(g => <Chip key={g} active={data.bloodGroup === g} onClick={() => onChange({ ...data, bloodGroup: data.bloodGroup === g ? "" : g })} accent="blood"><GroupLabel g={g} /></Chip>)}
          </div>
        </Field>
      </div>
      <Button onClick={onNext} disabled={!valid} className="w-full py-3.5 mt-auto">{t.next}</Button>
    </div>
  );
}
