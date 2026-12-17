import { useState } from "react";
import { useLang, tx, LangToggle, hasImmigrantContent } from "../lib/i18n.jsx";
import { activeRecs } from "../lib/api.js";
import { vaccinesData, getRecommendations, emergencyCasesData, vaxAndDonation } from "../data/vaccines.js";
import { vaccinationImmigrants } from "../data/immigrants.js";
import { vaccinationPhrases, phraseTips } from "../data/phrases.js";
import { cityName, mapsLink } from "../data/places.js";
import { usePlaces } from "../lib/places.jsx";
import { PhrasesSheet, ImmigrantBlock, NewsFeed, PlaceUpdated, SourceList } from "../components/content.jsx";
import { PlanCard } from "../components/forms.jsx";
import { adultBoosters, adultNoRecordsText, ADULT_SOURCE_KEYS, ADULT_FIELDS, ADULT_CATEGORIES, vaccineSafety } from "../data/adultBoosters.js";
import { Card, BulletList, SectionLabel, Tabs, ScreenHeader, Button, Icon, ExtLink, RowButton, Sheet, Collapsible } from "../components/ui.jsx";

function statusCfg(t) {
  return {
    needed: { cls: "border-l-blood-500", badge: "text-blood-700", label: t.statusNeeded },
    booster: { cls: "border-l-sky-600", badge: "text-sky-800", label: t.statusBooster },
    check: { cls: "border-l-amber-500", badge: "text-amber-800", label: t.statusCheck },
    ok: { cls: "border-l-pine-500", badge: "text-pine-700", label: t.statusOk },
  };
}

function VaccineInfoSheet({ vaccine, onClose }) {
  const { t } = useLang();
  return (
    <Sheet kicker={t.vaxInfoAbout} title={vaccine.label} onClose={onClose}
      footer={<Button className="w-full" onClick={onClose}>{t.gotIt}</Button>}>
      {[[t.vaxInfoWhen, vaccine.info.ages], [t.vaxInfoWho, vaccine.info.who], [t.vaxInfoBooster, vaccine.info.booster], [t.vaxInfoNote, vaccine.info.note]].map(([k, v]) => (
        <div key={k}><div className="label mb-1">{k}</div><div className="text-[15px] text-stone-700 leading-relaxed">{v}</div></div>
      ))}
    </Sheet>
  );
}

export function VaccineQuiz({ done, dontKnow, notDone, onChange, onFinish, onBack }) {
  const { t, lang } = useLang();
  const VACCINES = vaccinesData(lang);
  const { setDone, setDk, setNot } = onChange;
  const [info, setInfo] = useState(null);
  const set = (id, kind) => {
    const has = { done: done.includes(id), dk: dontKnow.includes(id), not: notDone.includes(id) };
    setDone(kind === "done" && !has.done ? [...done.filter(x => x !== id), id] : done.filter(x => x !== id));
    setDk(kind === "dk" && !has.dk ? [...dontKnow.filter(x => x !== id), id] : dontKnow.filter(x => x !== id));
    setNot(kind === "not" && !has.not ? [...notDone.filter(x => x !== id), id] : notDone.filter(x => x !== id));
  };
  const btn = (active, cls) => `w-9 h-9 rounded-md text-[15px] font-semibold border transition-colors ${active ? cls : "border-stone-200 text-stone-400 bg-white"}`;
  return (
    <div className="min-h-[100dvh] bg-paper flex flex-col px-5 pt-6 pb-6 max-w-md mx-auto">
      <div className="flex justify-between items-center mb-4">
        <button onClick={onBack} className="text-[14px] text-stone-500 inline-flex items-center gap-1"><Icon name="back" className="w-4 h-4" />{t.back}</button>
        <LangToggle />
      </div>
      <h1 className="font-serif text-[24px] font-semibold leading-tight">{t.quizVaxTitle}</h1>
      <p className="text-[14px] text-stone-500 mt-1 mb-3">{t.quizVaxSubtitle}</p>
      <div className="flex gap-3 text-[12px] text-stone-500 mb-3">
        <span>{t.legendDone}</span><span>{t.legendUnsure}</span><span>{t.legendNot}</span>
      </div>
      <div className="flex flex-col gap-2 mb-6">
        {VACCINES.map(v => (
          <div key={v.id} className="bg-white border border-stone-200 rounded-lg flex items-center gap-2 p-3">
            <button onClick={() => setInfo(v)} className="flex-1 min-w-0 text-left">
              <div className="text-[15px] font-medium leading-snug underline decoration-dotted decoration-stone-300 underline-offset-4">{v.label}</div>
              <div className="text-[13px] text-stone-500 mt-0.5">{v.hint}</div>
            </button>
            <div className="flex gap-1 flex-shrink-0">
              <button aria-label={t.legendDone} onClick={() => set(v.id, "done")} className={btn(done.includes(v.id), "bg-pine-600 border-pine-600 text-white")}>✓</button>
              <button aria-label={t.legendUnsure} onClick={() => set(v.id, "dk")} className={btn(dontKnow.includes(v.id), "bg-amber-500 border-amber-500 text-white")}>?</button>
              <button aria-label={t.legendNot} onClick={() => set(v.id, "not")} className={btn(notDone.includes(v.id), "bg-blood-600 border-blood-600 text-white")}>✕</button>
            </div>
          </div>
        ))}
      </div>
      <Button className="w-full mt-auto py-3.5" onClick={onFinish}>{t.seeResult}</Button>
      {info && <VaccineInfoSheet vaccine={info} onClose={() => setInfo(null)} />}
    </div>
  );
}

function VaccineCard({ rec, isDone, onToggle }) {
  const { t } = useLang();
  const cfg = statusCfg(t)[rec.status];
  return (
    <div className={`bg-white border border-stone-200 border-l-4 rounded-lg p-4 ${isDone ? "border-l-pine-500 opacity-70" : cfg.cls}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className={`text-[11px] font-semibold uppercase tracking-wider ${isDone ? "text-pine-700" : cfg.badge}`}>{isDone ? t.statusDone : cfg.label}</div>
          <div className="text-[15px] font-semibold mt-0.5">{rec.label}</div>
        </div>
        <button onClick={() => onToggle(rec.id)} className={`flex-shrink-0 text-[13px] px-3 py-1.5 rounded-md font-medium border ${isDone ? "border-stone-300 text-stone-500" : "border-blood-600 bg-blood-600 text-white"}`}>
          {isDone ? t.undo : t.markDone}
        </button>
      </div>
      <p className="text-[14px] text-stone-600 leading-relaxed mt-2">{rec.why}</p>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-stone-500 mt-2">
        <span className="inline-flex items-center gap-1"><Icon name="clock" className="w-3.5 h-3.5" />{rec.interval}</span>
        <span>{rec.cost}</span>
      </div>
    </div>
  );
}

function EmergencySheet({ city, onClose }) {
  const { t, lang } = useLang();
  const [sel, setSel] = useState(null);
  const cases = emergencyCasesData(lang);
  return (
    <Sheet kicker={t.emergencyTitle} title={sel ? sel.title : t.whatSituation} onClose={onClose}>
      {!sel && (
        <>
          <div className="text-[13px] text-blood-800 bg-blood-50 border border-blood-100 rounded-md p-3">{t.emergencyBanner}</div>
          {cases.map(c => (
            <button key={c.id} onClick={() => setSel(c)} className="flex items-center gap-3 bg-white border border-stone-200 rounded-lg p-3.5 text-left hover:border-stone-400">
              <div className="flex-1">
                <div className="text-[15px] font-medium flex items-center gap-2">{c.title}{c.urgent && <span className="text-[11px] uppercase tracking-wider text-blood-700 font-semibold">{t.urgent}</span>}</div>
                <div className="text-[13px] text-stone-500">{c.subtitle}</div>
              </div>
              <Icon name="arrow" className="w-4 h-4 text-stone-400" />
            </button>
          ))}
        </>
      )}
      {sel && (
        <>
          <button onClick={() => setSel(null)} className="text-[14px] text-stone-500 inline-flex items-center gap-1 self-start"><Icon name="back" className="w-4 h-4" />{t.back}</button>
          <div className={`rounded-lg p-4 text-white ${sel.urgent ? "bg-blood-700" : "bg-amber-700"}`}>
            <div className="text-[11px] uppercase tracking-wider opacity-80 mb-1">{t.whatToDoNow}</div>
            <div className="text-[15px] leading-relaxed">{sel.action}</div>
          </div>
          {sel.categories.length > 0 && <BulletList items={sel.categories} />}
          <SectionLabel>{t.neededVaccines}</SectionLabel>
          {sel.vaccines.map((v, i) => (
            <div key={i} className={`bg-white border rounded-lg p-3.5 ${v.critical ? "border-blood-200" : "border-stone-200"}`}>
              <div className="text-[15px] font-medium">{v.name}</div>
              <div className="text-[14px] text-stone-600 mt-0.5 leading-relaxed">{v.detail}</div>
            </div>
          ))}
          <Card>
            <SectionLabel>{t.whereToGo}</SectionLabel>
            <div className="text-[15px] mb-3">{sel.where}</div>
            <a href={mapsLink(`${sel.whereQuery} ${city}`)} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-blood-600 text-white font-medium py-2.5 rounded-md text-[14px]">{t.findNearest}</a>
          </Card>
          <a href="tel:194" className="text-center text-[15px] font-semibold text-blood-700 py-2">{t.ambulance}</a>
          <SourceList keys={sel.id === "dog_bite" ? ["whoRabies", "batut2026"] : sel.id === "blood_contact" ? ["whoHivPep", "batut2026"] : ["batut2026"]} />
        </>
      )}
    </Sheet>
  );
}

function AdultTab({ age }) {
  const { t, lang } = useLang();
  const forYou = b => (b.minAge && age >= b.minAge) || (b.maxAge && age > 0 && age <= b.maxAge);
  const catLabel = id => tx(ADULT_CATEGORIES.find(c => c.id === id)?.label, lang);
  return (
    <>
      <p className="text-[15px] leading-relaxed text-stone-700">{t.adultIntro}</p>
      <Collapsible title={t.adultCategoriesTitle}>
        <dl className="flex flex-col gap-2">
          {ADULT_CATEGORIES.map(c => (
            <div key={c.id} className="text-[14px]"><dt className="font-semibold inline">{tx(c.label, lang)}.</dt> <dd className="inline text-stone-700">{tx(c.text, lang)}</dd></div>
          ))}
        </dl>
      </Collapsible>
      {adultBoosters.map(b => (
        <Collapsible key={b.id} title={tx(b.name, lang)} subtitle={[catLabel(b.category), forYou(b) ? t.adultForYou : ""].filter(Boolean).join(" · ")}>
          <dl className="flex flex-col gap-3">
            {ADULT_FIELDS.filter(([f]) => b[f]).map(([f, label]) => (
              <div key={f}><dt className="label mb-0.5">{t[label]}</dt><dd className="text-[14px] text-stone-700 leading-relaxed">{tx(b[f], lang)}</dd></div>
            ))}
          </dl>
        </Collapsible>
      ))}
      {vaccineSafety.map(s => (
        <Collapsible key={s.id} tone="pine" title={tx(s.title, lang)}>
          <BulletList items={s.items.map(x => tx(x, lang))} />
        </Collapsible>
      ))}
      <Card tone="pine">
        <div className="text-[14px] font-semibold mb-1">{t.adultNoRecords}</div>
        <p className="text-[14px] text-stone-700 leading-relaxed">{tx(adultNoRecordsText, lang)}</p>
      </Card>
      <SourceList keys={ADULT_SOURCE_KEYS} />
    </>
  );
}

export default function VaccinationScreen({ basic, vaxQuizDone, done, dontKnow, notDone, doneDynamic, onToggleDone, onStartQuiz, plans, onPlan, onCompletePlan, onDeletePlan, recItems, onOpenMap }) {
  const { t, lang } = useLang();
  const [tabState, setTab] = useState("mine");
  const tab = tabState === "foreign" && !hasImmigrantContent(lang) ? "mine" : tabState;
  const [showEmergency, setShowEmergency] = useState(false);
  const [showPhrases, setShowPhrases] = useState(false);
  const age = Number(basic.age);
  const recs = getRecommendations(age, done, dontKnow, notDone, lang);
  const isDone = id => doneDynamic.includes(id);
  const needed = recs.filter(r => r.status === "needed" && !isDone(r.id));
  const booster = recs.filter(r => r.status === "booster" && !isDone(r.id));
  const check = recs.filter(r => r.status === "check" && !isDone(r.id));
  const doneList = recs.filter(r => isDone(r.id));
  const okCount = recs.filter(r => r.status === "ok" && !isDone(r.id)).length + doneList.length;
  const vaxPlans = plans.filter(p => p.type === "vaccine");
  const news = activeRecs(recItems, { category: "vaccination", city: basic.city });
  const allPlaces = usePlaces();
  const places = allPlaces.filter(p => p.kind === "vaccination" && p.city === basic.city);

  const group = (label, list) => list.length > 0 && (
    <section key={label}>
      <SectionLabel>{label}</SectionLabel>
      <div className="flex flex-col gap-2">{list.map(r => <VaccineCard key={r.id} rec={r} isDone={isDone(r.id)} onToggle={onToggleDone} />)}</div>
    </section>
  );

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <ScreenHeader kicker={cityName(basic.city, lang)} title={t.vaxTitle} right={<LangToggle />} />
      <div className="flex-1 overflow-auto">
        <div className="px-5 pb-4 flex flex-col gap-3">
          {vaxQuizDone ? (
            <div className="bg-pine-700 text-white rounded-lg p-4 grid grid-cols-4 gap-2">
              {[[needed.length, t.summaryNeeded], [booster.length, t.summaryBooster], [check.length, t.summaryCheck], [okCount, t.summaryOk]].map(([n, l]) => (
                <div key={l}><div className="font-serif text-[24px] font-semibold tabular leading-none">{n}</div><div className="text-[12px] opacity-80 mt-1">{l}</div></div>
              ))}
            </div>
          ) : (
            <Card tone="pine">
              <div className="font-serif text-[18px] font-semibold">{t.quizCtaTitle}</div>
              <p className="text-[14px] text-stone-700 mt-1 mb-3">{t.quizCtaText}</p>
              <Button onClick={onStartQuiz}>{t.quizCtaBtn}</Button>
            </Card>
          )}
          <button onClick={() => setShowEmergency(true)} className="w-full flex items-center gap-3 border border-blood-200 bg-white rounded-lg p-3.5 text-left hover:border-blood-500">
            <span className="w-10 h-10 rounded-md bg-blood-600 text-white flex items-center justify-center flex-shrink-0"><Icon name="alert" /></span>
            <span className="flex-1"><span className="block text-[15px] font-medium">{t.emergencyTitle}</span><span className="block text-[13px] text-stone-500">{t.emergencySubtitle}</span></span>
            <Icon name="arrow" className="w-4 h-4 text-stone-400" />
          </button>
          {vaxPlans.length > 0 && <div className="flex flex-col gap-2">{vaxPlans.map(p => <PlanCard key={p.id} plan={p} onComplete={onCompletePlan} onDelete={onDeletePlan} />)}</div>}
          <NewsFeed items={news} accent="pine" />
        </div>
        <div className="sticky top-0 z-10">
          <Tabs active={tab} onChange={setTab} accent="pine" tabs={[
            { id: "mine", label: t.tabMyVax }, { id: "adult", label: t.tabAdult }, { id: "where", label: t.tabWhere },
            ...(hasImmigrantContent(lang) ? [{ id: "foreign", label: t.tabForeigners }] : []),
          ]} />
        </div>
        <div className="px-5 py-4 flex flex-col gap-4">
          {tab === "mine" && (
            <>
              <Button variant="outline" onClick={onPlan} className="w-full"><Icon name="calendar" className="w-4 h-4" />{t.planVax}</Button>
              {vaxQuizDone && (
                <>
                  {group(t.needSection, needed)}
                  {group(t.boosterSection, booster)}
                  {group(t.checkSection, check)}
                  {group(t.doneSection, doneList)}
                  {needed.length === 0 && booster.length === 0 && check.length === 0 && (
                    <Card className="text-center"><div className="font-serif text-[17px] font-semibold">{t.allGoodTitle}</div><div className="text-[14px] text-stone-500 mt-1">{t.allGoodSubtitle}</div></Card>
                  )}
                  <button onClick={onStartQuiz} className="text-[14px] text-pine-700 font-medium self-start">{t.retakeQuiz}</button>
                </>
              )}
            </>
          )}
          {tab === "adult" && <AdultTab age={age} />}
          {tab === "foreign" && hasImmigrantContent(lang) && (
            <>
              <ImmigrantBlock data={vaccinationImmigrants} accent="pine" defaultOpen />
              <RowButton icon="chat" accent="pine" title={t.phrasesBtn} subtitle={t.phrasesBtnHintVax} onClick={() => setShowPhrases(true)} />
            </>
          )}
          {tab === "where" && (
            <>
              <Collapsible defaultOpen title={`${t.whereTitle} — ${cityName(basic.city, lang)}`} subtitle={t.whereHint}>
                <div className="flex flex-col gap-2">
                  {places.map(c => (
                    <div key={c.id} className="border border-stone-200 rounded-lg p-3.5">
                      <div className="text-[14px] font-semibold">{tx(c.name, lang)}</div>
                      <div className="text-[13px] text-stone-500 mt-0.5">{[c.address, tx(c.hours, lang)].filter(Boolean).join(" · ")}</div>
                      <div className="text-[13px] text-stone-600 mt-1">{tx(c.note, lang)}</div>
                      <PlaceUpdated place={c} className="mt-1" />
                      <ExtLink href={mapsLink(c.mapsQuery)} className="text-[13px] text-stone-700 mt-2">{t.route}</ExtLink>
                    </div>
                  ))}
                  <button onClick={() => onOpenMap("vaccination")} className="text-[13px] text-pine-700 font-semibold self-start mt-1">{t.openMap}</button>
                </div>
              </Collapsible>
              <Collapsible title={tx(vaxAndDonation.title, lang)}>
                <p className="text-[14px] text-stone-700 leading-relaxed">{tx(vaxAndDonation.text, lang)}</p>
              </Collapsible>
            </>
          )}
        </div>
      </div>
      {showEmergency && <EmergencySheet city={cityName(basic.city, "sr")} onClose={() => setShowEmergency(false)} />}
      {showPhrases && <PhrasesSheet title={t.phrasesTitleVax} groups={vaccinationPhrases} tips={phraseTips.vaccination} onClose={() => setShowPhrases(false)} />}
    </div>
  );
}
