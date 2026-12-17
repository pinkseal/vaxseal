import { useState } from "react";
import { useLang, tx, LangToggle, hasImmigrantContent, srLatin } from "../lib/i18n.jsx";
import { donationStatus } from "../lib/health.js";
import { activeRecs } from "../lib/api.js";
import {
  donationIntro, eligibility, eligibilityNote, howToSteps, beforeTips, afterTips, adverseReactions, ironNote,
  permanentDeferrals, individualDeferrals, temporaryDeferrals, vaccineDeferrals, deferralNote, DONATION_SOURCES,
  components, componentsIntro, apheresisIntro, apheresisTypes, processSteps, testingNote, recoveryNote,
  RED_CELL_CAN_GIVE_TO, BLOOD_GROUPS, PLASMA_CAN_GIVE_TO, ABO_GROUPS, aboOf, compatNote, fallbackMobilePoints, ITKS_URL,
} from "../data/donation.js";
import { donationImmigrants } from "../data/immigrants.js";
import { donationPhrases, phraseTips } from "../data/phrases.js";
import { chronicConditionsData } from "../data/vaccines.js";
import { cityName, mapsLink } from "../data/places.js";
import { usePlaces } from "../lib/places.jsx";
import { PhrasesSheet, ImmigrantBlock, NewsFeed, NewsItem, PlaceUpdated, SourceList } from "../components/content.jsx";
import { PlanCard } from "../components/forms.jsx";
import { Card, SectionLabel, Tabs, ScreenHeader, BulletList, Icon, ExtLink, RowButton, Collapsible, formatDate } from "../components/ui.jsx";

function StatusCard({ basic, donationRecords, onLogDonation, onPlan }) {
  const { t, lang } = useLang();
  const st = donationStatus(donationRecords, basic.gender);
  return (
    <div className="bg-pine-700 text-white rounded-lg p-4">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-md border border-white/30 flex flex-col items-center justify-center flex-shrink-0">
          <span className="font-serif text-[22px] font-semibold leading-none">{basic.bloodGroup || "?"}</span>
          <span className="text-[10px] uppercase tracking-wider opacity-70 mt-1">{t.bloodGroup.split(" ")[0]}</span>
        </div>
        <div className="min-w-0">
          {st.status === "none" && <div className="text-[14px] leading-snug opacity-95">{t.noDonationsYet}</div>}
          {st.status === "eligible" && (
            <>
              <div className="font-serif text-[19px] font-semibold leading-tight">{t.eligibleNow}</div>
              <div className="text-[12px] opacity-85 leading-snug mt-1">{t.eligibleNowNote}</div>
            </>
          )}
          {st.status === "wait" && (
            <>
              <div className="text-[13px] opacity-80">{t.eligibleFrom}</div>
              <div className="font-serif text-[19px] font-semibold tabular">{formatDate(st.next.toISOString().slice(0, 10), lang)}</div>
              <div className="text-[13px] opacity-80 tabular">{st.daysLeft} {t.daysLeft}</div>
            </>
          )}
        </div>
      </div>
      <div className="flex gap-2 mt-4">
        <button onClick={onLogDonation} className="flex-1 bg-blood-600 text-white rounded-md py-2 text-[14px] font-medium hover:bg-blood-700">{t.logDonation}</button>
        <button onClick={onPlan} className="flex-1 bg-white text-pine-800 rounded-md py-2 text-[14px] font-medium hover:bg-pine-50">{t.planDonation}</button>
      </div>
    </div>
  );
}

function HowTab({ basic, onOpenMap, onOpenPhrases }) {
  const { t, lang } = useLang();
  const places = usePlaces();
  const centers = places.filter(p => (p.kind === "donation" || p.kind === "mobile") && p.city === basic.city);
  return (
    <>
      <p className="text-[15px] leading-relaxed text-stone-700">{tx(donationIntro, lang)}</p>

      <Collapsible title={t.stepsTitle} subtitle={howToSteps.map(s => tx(s.title, lang)).slice(0, 2).join(" · ") + " …"}>
        <ol className="flex flex-col gap-3">
          {howToSteps.map((s, i) => (
            <li key={i} className="flex gap-3">
              <span className="text-[17px] font-bold text-pine-700 w-5 flex-shrink-0 leading-tight tabular">{i + 1}</span>
              <div>
                <div className="text-[14px] font-semibold text-ink">{tx(s.title, lang)}</div>
                <div className="text-[14px] text-stone-600 leading-relaxed mt-0.5">{tx(s.text, lang)}</div>
              </div>
            </li>
          ))}
        </ol>
      </Collapsible>

      <Collapsible title={t.eligibilityTitle}>
        <dl className="divide-y divide-stone-100">
          {eligibility.map((r, i) => (
            <div key={i} className="flex justify-between gap-4 py-2 text-[14px]">
              <dt className="text-stone-500 flex-shrink-0">{tx(r.k, lang)}</dt>
              <dd className="text-ink text-right">{tx(r.v, lang)}</dd>
            </div>
          ))}
        </dl>
        <p className="text-[13px] text-stone-500 leading-relaxed mt-2">{tx(eligibilityNote, lang)}</p>
      </Collapsible>

      <Collapsible title={t.beforeTitle}><BulletList items={beforeTips.map(x => tx(x, lang))} /></Collapsible>
      <Collapsible title={t.afterTitle}><BulletList items={afterTips.map(x => tx(x, lang))} /></Collapsible>
      <Collapsible tone="blood" title={t.reactionsTitle}>
        <div className="divide-y divide-blood-100">
          {adverseReactions.map((r, i) => (
            <div key={i} className="py-2 text-[14px]">
              <div className={`font-semibold ${r.urgent ? "text-blood-700" : "text-ink"}`}>{tx(r.what, lang)}</div>
              <div className="text-stone-700 leading-relaxed">{tx(r.action, lang)}</div>
            </div>
          ))}
        </div>
      </Collapsible>
      <Collapsible title={t.ironTitle}>
        <p className="text-[14px] text-stone-700 leading-relaxed">{tx(ironNote, lang)}</p>
      </Collapsible>

      {hasImmigrantContent(lang) && (
        <>
          <ImmigrantBlock data={donationImmigrants} accent="blood" />
          <RowButton icon="chat" title={t.phrasesBtn} subtitle={t.phrasesBtnHintDon} onClick={onOpenPhrases} />
        </>
      )}

      {centers.length > 0 && (
        <Collapsible title={`${t.whereDonate} — ${cityName(basic.city, lang)}`}>
          <div className="flex flex-col gap-2">
            {centers.map(c => (
              <div key={c.id} className="border border-stone-200 rounded-lg p-3.5">
                <div className="text-[14px] font-semibold">{tx(c.name, lang)}</div>
                <div className="text-[13px] text-stone-500 mt-0.5">{[c.address, tx(c.hours, lang)].filter(Boolean).join(" · ")}</div>
                <PlaceUpdated place={c} className="mt-0.5" />
                <div className="flex gap-4 mt-2 text-[13px]">
                  <ExtLink href={mapsLink(c.mapsQuery)} className="text-stone-700">{t.route}</ExtLink>
                  {c.phone && <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="text-stone-700 underline underline-offset-2 decoration-stone-300">{c.phone}</a>}
                </div>
              </div>
            ))}
            <button onClick={() => onOpenMap("donation")} className="text-[13px] text-pine-700 font-semibold self-start mt-1">{t.openMap}</button>
          </div>
        </Collapsible>
      )}
      <SourceList keys={DONATION_SOURCES.how} />
    </>
  );
}

function DeferralRows({ rows }) {
  const { t, lang } = useLang();
  return (
    <div className="divide-y divide-stone-100">
      {rows.map((r, i) => (
        <div key={i} className="flex justify-between gap-4 py-2 text-[14px]">
          <span className="text-stone-700">{tx(r.what, lang)}</span>
          <span className="text-right flex-shrink-0 max-w-[45%]">
            <span className="block text-ink font-semibold">{tx(r.period, lang)}</span>
            {r.from && <span className="block text-[12px] text-stone-500 leading-snug">{tx(r.from, lang)}</span>}
          </span>
        </div>
      ))}
    </div>
  );
}

function DeferralsTab({ basic }) {
  const { t, lang } = useLang();
  const mine = chronicConditionsData(lang).filter(c => basic.chronic?.[c.key]);
  return (
    <>
      <p className="text-[15px] leading-relaxed text-stone-700">{t.deferralsIntro}</p>
      {mine.length > 0 && (
        <Card tone="amber">
          <SectionLabel>{t.yourConditions}</SectionLabel>
          <div className="flex flex-col gap-2">
            {mine.map(c => <div key={c.key} className="text-[14px]"><span className="font-semibold">{c.label}.</span> <span className="text-stone-700">{c.donNote}</span></div>)}
          </div>
        </Card>
      )}
      <Collapsible title={t.temporaryTitle} subtitle={`${temporaryDeferrals.length}`}>
        <DeferralRows rows={temporaryDeferrals} />
      </Collapsible>
      <Collapsible title={t.vaccineDeferralsTitle} subtitle={`${vaccineDeferrals.length}`}>
        <DeferralRows rows={vaccineDeferrals} />
      </Collapsible>
      <Collapsible tone="amber" title={t.individualTitle} subtitle={`${individualDeferrals.length}`}>
        <div className="flex flex-col gap-3">
          {individualDeferrals.map((r, i) => (
            <div key={i} className="text-[14px]">
              <div className="font-semibold text-ink">{tx(r.what, lang)}</div>
              <div className="text-stone-700 leading-relaxed">{tx(r.text, lang)}</div>
            </div>
          ))}
        </div>
      </Collapsible>
      <Collapsible tone="blood" title={t.permanentTitle} subtitle={`${permanentDeferrals.length}`}>
        <BulletList items={permanentDeferrals.map(x => tx(x, lang))} />
      </Collapsible>
      <p className="text-[13px] text-stone-500 leading-relaxed">{tx(deferralNote, lang)}</p>
      <SourceList keys={DONATION_SOURCES.deferrals} />
    </>
  );
}

function GroupChip({ g, on }) {
  return <span className={`px-2.5 py-1 rounded-md text-[14px] font-medium tabular border ${on ? "bg-blood-600 border-blood-600 text-white" : "border-stone-200 text-stone-300"}`}>{g}</span>;
}

function BloodTab({ basic }) {
  const { t, lang } = useLang();
  const compat = basic.bloodGroup && RED_CELL_CAN_GIVE_TO[basic.bloodGroup];
  return (
    <>
      <p className="text-[15px] leading-relaxed text-stone-700">{tx(componentsIntro, lang)}</p>
      <Collapsible title={t.componentsTitle} subtitle={components.map(c => tx(c.name, lang)).join(" · ")}>
        <div className="flex flex-col gap-3">
          {components.map(c => (
            <div key={c.key}>
              <div className="text-[15px] font-bold text-blood-700">{tx(c.name, lang)}</div>
              <div className="text-[14px] text-stone-700 mt-0.5 leading-relaxed"><span className="text-stone-500">{t.usedFor}: </span>{tx(c.use, lang)}</div>
              <div className="text-[13px] text-stone-500 mt-1 flex items-center gap-1.5"><Icon name="clock" className="w-4 h-4" />{t.storage}: {tx(c.store, lang)}</div>
            </div>
          ))}
        </div>
      </Collapsible>
      <Collapsible title={t.processTitle}>
        <ol className="relative border-l border-stone-300 ml-2 flex flex-col gap-4 mt-1">
          {processSteps.map((s, i) => (
            <li key={i} className="pl-5 relative">
              <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-pine-600" />
              <div className="flex items-baseline gap-2">
                <span className="text-[14px] font-semibold">{tx(s.t, lang)}</span>
                {s.m && <span className="text-[12px] text-stone-500 tabular">{s.m.replace("'", " min")}</span>}
              </div>
              <div className="text-[14px] text-stone-600 leading-relaxed">{tx(s.x, lang)}</div>
            </li>
          ))}
        </ol>
        <p className="text-[14px] text-stone-600 leading-relaxed mt-4">{tx(recoveryNote, lang)}</p>
      </Collapsible>
      <Collapsible tone="amber" title={t.testingTitle}>
        <p className="text-[14px] text-stone-700 leading-relaxed">{tx(testingNote, lang)}</p>
      </Collapsible>
      <Collapsible title={t.apheresisTitle}>
        <p className="text-[14px] text-stone-700 leading-relaxed">{tx(apheresisIntro, lang)}</p>
        <div className="flex flex-col gap-3 mt-3">
          {apheresisTypes.map((a, i) => (
            <div key={i}>
              <div className="text-[15px] font-bold text-blood-700">{tx(a.name, lang)}</div>
              <div className="text-[14px] text-stone-700 leading-relaxed mt-0.5">{tx(a.text, lang)}</div>
            </div>
          ))}
        </div>
      </Collapsible>
      <Collapsible title={t.compatTitle} subtitle={basic.bloodGroup || ""}>
        {compat ? (
          <div className="flex flex-col gap-3">
            <div>
              <div className="label mb-1.5">{t.compatRed}</div>
              <div className="flex flex-wrap gap-1.5">
                {BLOOD_GROUPS.map(g => <GroupChip key={g} g={g} on={compat.includes(g)} />)}
              </div>
            </div>
            <div>
              <div className="label mb-1.5">{t.compatPlasma}</div>
              <div className="flex flex-wrap gap-1.5">
                {ABO_GROUPS.map(g => <GroupChip key={g} g={g} on={(PLASMA_CAN_GIVE_TO[aboOf(basic.bloodGroup)] || []).includes(g)} />)}
              </div>
            </div>
          </div>
        ) : <p className="text-[14px] text-stone-500">{t.compatUnknown}</p>}
        <p className="text-[13px] text-stone-500 leading-relaxed mt-3">{tx(compatNote, lang)}</p>
      </Collapsible>
      <SourceList keys={DONATION_SOURCES.blood} />
    </>
  );
}

function MobileTab({ itks, recs, onOpenMap }) {
  const { t, lang } = useLang();
  const live = itks.live && itks.items.length > 0;
  const view = s => (lang === "ru" ? s : srLatin(s));
  return (
    <>
      <p className="text-[15px] leading-relaxed text-stone-700">{t.mobileIntro}</p>
      {recs.length > 0 && <div className="flex flex-col gap-2">{recs.map(r => <NewsItem key={r.id} r={r} />)}</div>}
      <div className="text-[12px] text-stone-500 flex items-center gap-1.5">
        <span className={`w-1.5 h-1.5 rounded-full ${live ? "bg-pine-500" : "bg-amber-500"}`} />
        {itks.loading ? t.loading : live ? t.mobileLive : t.mobileOffline}
      </div>
      <div className="flex flex-col gap-2">
        {live
          ? itks.items.map(p => (
              <div key={p.id} className="bg-white border border-stone-200 rounded-lg p-4">
                {p.date && <div className="text-[12px] text-stone-500 tabular mb-0.5">{p.date}</div>}
                <div className="text-[15px] font-semibold leading-snug">{view(p.title)}</div>
                {p.text && <div className="text-[14px] text-stone-600 leading-relaxed mt-1">{view(p.text)}</div>}
                <ExtLink href={p.url} className="text-[13px] text-stone-700 mt-2">{t.readMore}</ExtLink>
              </div>
            ))
          : fallbackMobilePoints.map(p => (
              <div key={p.id} className="bg-white border border-stone-200 rounded-lg p-4">
                <div className="text-[15px] font-semibold leading-snug">{tx(p.title, lang)}</div>
                <div className="text-[13px] text-stone-600 mt-1">{tx(p.when, lang)}</div>
                <div className="text-[13px] text-stone-500">{tx(p.place, lang)}</div>
                <div className="flex gap-4 mt-2 text-[13px]">
                  <ExtLink href={p.url} className="text-stone-700">{t.readMore}</ExtLink>
                  <button onClick={() => onOpenMap("mobile")} className="text-pine-700 font-semibold">{t.showOnMap}</button>
                </div>
              </div>
            ))}
      </div>
      <ExtLink href={ITKS_URL} className="text-[14px] text-pine-700 font-semibold">{t.openItks}</ExtLink>
    </>
  );
}

export default function DonationScreen({ basic, donationRecords, plans, recItems, itks, onLogDonation, onPlan, onCompletePlan, onDeletePlan, onOpenMap }) {
  const { t, lang } = useLang();
  const [tab, setTab] = useState("how");
  const [showPhrases, setShowPhrases] = useState(false);
  const news = activeRecs(recItems, { category: "donation", city: basic.city });
  const mobileRecs = activeRecs(recItems, { category: "mobile", city: basic.city });
  const donPlans = plans.filter(p => p.type === "donation");
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <ScreenHeader kicker={cityName(basic.city, lang)} title={t.donationTitle} right={<LangToggle />} />
      <div className="flex-1 overflow-auto">
        <div className="px-5 pb-4 flex flex-col gap-4">
          <StatusCard basic={basic} donationRecords={donationRecords} onLogDonation={onLogDonation} onPlan={onPlan} />
          {donPlans.length > 0 && <div className="flex flex-col gap-2">{donPlans.map(p => <PlanCard key={p.id} plan={p} onComplete={onCompletePlan} onDelete={onDeletePlan} />)}</div>}
          <NewsFeed items={news} accent="blood" />
        </div>
        <div className="sticky top-0 z-10">
          <Tabs active={tab} onChange={setTab} accent="pine" tabs={[
            { id: "how", label: t.tabHow }, { id: "deferrals", label: t.tabDeferrals },
            { id: "blood", label: t.tabBlood }, { id: "mobile", label: t.tabMobile },
          ]} />
        </div>
        <div className="px-5 py-4 flex flex-col gap-4">
          {tab === "how" && <HowTab basic={basic} onOpenMap={onOpenMap} onOpenPhrases={() => setShowPhrases(true)} />}
          {tab === "deferrals" && <DeferralsTab basic={basic} />}
          {tab === "blood" && <BloodTab basic={basic} />}
          {tab === "mobile" && <MobileTab itks={itks} recs={mobileRecs} onOpenMap={onOpenMap} />}
        </div>
      </div>
      {showPhrases && <PhrasesSheet title={t.phrasesTitleDon} groups={donationPhrases} tips={phraseTips.donation} onClose={() => setShowPhrases(false)} />}
    </div>
  );
}
