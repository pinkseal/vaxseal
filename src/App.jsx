import { useState, useEffect, useMemo } from "react";
import { store } from "./lib/store.js";
import { LangContext, buildDict, detectLang, LANGS } from "./lib/i18n.jsx";
import { fetchRecommendations, fetchPlaceOverrides, fetchItks } from "./lib/api.js";
import { PlacesContext } from "./lib/places.jsx";
import { UI } from "./data/ui.js";
import { vaccinesData } from "./data/vaccines.js";
import { normalizeCity, mergePlaces } from "./data/places.js";
import { Icon } from "./components/ui.jsx";
import { AddDonationSheet, AddVaccineSheet, AddPlanSheet } from "./components/forms.jsx";
import { WelcomeScreen, BasicScreen } from "./screens/Onboarding.jsx";
import DonationScreen from "./screens/DonationScreen.jsx";
import VaccinationScreen, { VaccineQuiz } from "./screens/VaccinationScreen.jsx";
import MapScreen from "./screens/MapScreen.jsx";
import JournalScreen from "./screens/JournalScreen.jsx";
import { TermsSheet } from "./components/content.jsx";
import AdminScreen from "./screens/AdminScreen.jsx";

// Storage keys keep the old "vaxpack-" prefix so existing users keep their data.
const K = { lang: "vaxpack-lang", profile: "vaxpack-profile", vaccines: "vaxpack-vaccines", records: "vaxpack-records", plans: "vaxpack-plans" };

const emptyBasic = { age: "", city: "", gender: "", bloodGroup: "", country: "RS", chronic: {}, allergies: "", notes: "" };
const uid = () => Date.now() + Math.floor(Math.random() * 1000);

// The admin screen opens only at the secret hash set in VITE_ADMIN_HASH (without "#").
// The value lives in Vercel env vars, not in the repo. If it is not set, admin is unreachable.
const ADMIN_HASH = (import.meta.env.VITE_ADMIN_HASH || "").replace(/^#/, "").trim();
const isAdminHash = () => typeof window !== "undefined" && ADMIN_HASH.length > 0 && window.location.hash === `#${ADMIN_HASH}`;

// Language and section from a prerendered URL like /en/vaccines/.
function routeFromPath() {
  if (typeof window === "undefined") return {};
  const m = window.location.pathname.match(/^\/(ru|en|sr)(?:\/([a-z-]+))?\/?$/);
  if (!m) return {};
  const slug = m[2] || "";
  const city = { "donate-blood-belgrade": "Beograd", "donate-blood-novi-sad": "Novi Sad", "donate-blood-nis": "Niš" }[slug];
  const tab = city ? "map"
    : slug.startsWith("vaccine-") ? "vaccines"
    : { donation: "donation", deferrals: "donation", blood: "donation", faq: "donation", vaccines: "vaccines", foreigners: "vaccines", places: "map" }[slug];
  return { lang: m[1], tab, city };
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [lang, setLangState] = useState("ru");
  const [screen, setScreen] = useState("welcome"); // welcome | basic | app | quiz | admin
  const [mainTab, setMainTab] = useState("donation");
  const [mapFilter, setMapFilter] = useState("all");
  const [mapCity, setMapCity] = useState("");
  const [sheet, setSheet] = useState(null); // addDonation | addVaccine | plan:donation | plan:vaccine

  const [basic, setBasic] = useState(emptyBasic);
  const [vaxQuizDone, setVaxQuizDone] = useState(false);
  const [done, setDone] = useState([]);
  const [dontKnow, setDontKnow] = useState([]);
  const [notDone, setNotDone] = useState([]);
  const [doneDynamic, setDoneDynamic] = useState([]); // marked done on a card
  const [vaxRecords, setVaxRecords] = useState([]); // { id, vaxId, label, date, clinic, auto? }
  const [donationRecords, setDonationRecords] = useState([]); // { id, date, center, type }
  const [plans, setPlans] = useState([]); // { id, type, vaxId?, date, time, clinic }

  const [quizDone, setQuizDone] = useState([]);
  const [quizDk, setQuizDk] = useState([]);
  const [quizNot, setQuizNot] = useState([]);

  const [recItems, setRecItems] = useState([]);
  const [recMode, setRecMode] = useState("server");
  const [showTerms, setShowTerms] = useState(false);
  const [placeOverrides, setPlaceOverrides] = useState([]);
  const places = useMemo(() => mergePlaces(placeOverrides), [placeOverrides]);
  const [itks, setItks] = useState({ items: [], live: false, loading: true });

  const setLang = l => { setLangState(l); if (loaded) store.set(K.lang, l); };

  useEffect(() => {
    (async () => {
      const savedLang = await store.get(K.lang);
      const p = await store.get(K.profile);
      const v = await store.get(K.vaccines);
      const r = await store.get(K.records);
      const pl = await store.get(K.plans);
      const route = routeFromPath();
      setLangState(route.lang || (LANGS.includes(savedLang) ? savedLang : detectLang()));
      if (route.tab) setMainTab(route.tab);
      if (route.city) setMapCity(route.city);
      if (p && p.age) {
        setBasic({ ...emptyBasic, ...p, city: normalizeCity(p.city), chronic: p.chronic || {} });
        setScreen("app");
      }
      if (v) {
        setDone(v.done || []); setDontKnow(v.dontKnow || []); setNotDone(v.notDone || []); setDoneDynamic(v.doneDynamic || []);
        setVaxQuizDone(v.quizDone ?? ((v.done || []).length + (v.dontKnow || []).length + (v.notDone || []).length > 0));
      }
      if (r) { setVaxRecords(r.vaxRecords || []); setDonationRecords(r.donationRecords || []); }
      if (pl) setPlans(pl);
      if (isAdminHash()) setScreen("admin");
      setLoaded(true);
    })();
    fetchRecommendations().then(({ items, mode }) => { setRecItems(items); setRecMode(mode); });
    fetchPlaceOverrides().then(({ items }) => setPlaceOverrides(items));
    fetchItks().then(res => setItks({ ...res, loading: false }));
  }, []);

  useEffect(() => {
    const onHash = () => { if (isAdminHash()) setScreen("admin"); };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => { if (loaded) store.set(K.profile, basic); }, [basic, loaded]);
  useEffect(() => { if (loaded) store.set(K.vaccines, { done, dontKnow, notDone, doneDynamic, quizDone: vaxQuizDone }); }, [done, dontKnow, notDone, doneDynamic, vaxQuizDone, loaded]);
  useEffect(() => { if (loaded) store.set(K.records, { vaxRecords, donationRecords }); }, [vaxRecords, donationRecords, loaded]);
  useEffect(() => { if (loaded) store.set(K.plans, plans); }, [plans, loaded]);
  useEffect(() => { if (typeof document !== "undefined") document.documentElement.lang = lang === "sr" ? "sr-Latn" : lang; }, [lang]);
  // Keep the admin screen out of search results.
  useEffect(() => {
    if (typeof document === "undefined") return;
    let tag = document.querySelector('meta[name="robots"]');
    if (screen === "admin") {
      if (!tag) { tag = document.createElement("meta"); tag.name = "robots"; document.head.appendChild(tag); }
      tag.content = "noindex, nofollow";
    } else if (tag) tag.remove();
  }, [screen]);

  const vaxLabel = id => (vaccinesData(lang).find(v => v.id === id) || {}).label || id;

  // ── Vaccine quiz ──
  const startQuiz = () => { setQuizDone([...done]); setQuizDk([...dontKnow]); setQuizNot([...notDone]); setScreen("quiz"); };
  const finishQuiz = () => {
    setDone([...quizDone]); setDontKnow([...quizDk]); setNotDone([...quizNot]); setVaxQuizDone(true);
    setVaxRecords(prev => {
      const have = new Set(prev.map(r => r.vaxId));
      const add = quizDone.filter(id => !have.has(id)).map((id, i) => ({ id: uid() + i, vaxId: id, label: vaxLabel(id), date: "", clinic: "", auto: true }));
      return [...add, ...prev];
    });
    setScreen("app"); setMainTab("vaccines");
  };

  // ── Vaccines ──
  const addVaccine = (vaxId, date, clinic) => {
    setDone(p => Array.from(new Set([...p, vaxId])));
    setDontKnow(p => p.filter(x => x !== vaxId)); setNotDone(p => p.filter(x => x !== vaxId));
    setVaxRecords(p => [{ id: uid(), vaxId, label: vaxLabel(vaxId), date: date || "", clinic: clinic || "" }, ...p]);
  };
  const toggleVaxDone = id => {
    if (doneDynamic.includes(id)) {
      setDoneDynamic(p => p.filter(x => x !== id));
      setVaxRecords(p => p.filter(r => !(r.vaxId === id && r.auto)));
    } else {
      setDoneDynamic(p => [...p, id]);
      setVaxRecords(p => p.some(r => r.vaxId === id && r.auto) ? p : [{ id: uid(), vaxId: id, label: vaxLabel(id), date: new Date().toISOString().slice(0, 10), clinic: "", auto: true }, ...p]);
    }
  };
  const setVaxDate = (recordId, date) => setVaxRecords(p => p.map(r => r.id === recordId ? { ...r, date } : r));
  const deleteVax = recordId => setVaxRecords(p => p.filter(r => r.id !== recordId));

  // ── Donations ──
  const addDonation = ({ date, center, type }) => setDonationRecords(p => [{ id: uid(), date: date || "", center: center || "", type: type || "whole" }, ...p]);
  const deleteDonation = id => setDonationRecords(p => p.filter(r => r.id !== id));

  // ── Plans ──
  const addPlan = plan => setPlans(p => [...p, { ...plan, id: uid() }].sort((a, b) => (a.date + (a.time || "")).localeCompare(b.date + (b.time || ""))));
  const deletePlan = id => setPlans(p => p.filter(x => x.id !== id));
  const completePlan = id => {
    const plan = plans.find(x => x.id === id);
    if (!plan) return;
    if (plan.type === "vaccine" && plan.vaxId) addVaccine(plan.vaxId, plan.date, plan.clinic);
    if (plan.type === "donation") addDonation({ date: plan.date, center: plan.clinic, type: "whole" });
    deletePlan(id);
  };

  const fullReset = () => {
    setScreen("welcome"); setMainTab("donation");
    setBasic(emptyBasic); setVaxQuizDone(false);
    setDone([]); setDontKnow([]); setNotDone([]); setDoneDynamic([]);
    setVaxRecords([]); setDonationRecords([]); setPlans([]); setMapCity(""); setMapFilter("all");
    Object.values(K).filter(k => k !== K.lang).forEach(k => store.remove(k));
  };

  // ── Backup: export / import ──
  const exportData = () => {
    const payload = {
      app: "vaxseal", version: 1, exportedAt: new Date().toISOString(),
      data: {
        lang, profile: basic,
        vaccines: { done, dontKnow, notDone, doneDynamic, quizDone: vaxQuizDone },
        records: { vaxRecords, donationRecords },
        plans,
      },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `vaxseal-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const importData = async file => {
    if (!file) return;
    let parsed;
    try { parsed = JSON.parse(await file.text()); } catch { parsed = null; }
    const d = parsed && parsed.app === "vaxseal" && parsed.data;
    const arr = x => (Array.isArray(x) ? x : []);
    if (!d || typeof d !== "object" || !d.profile || typeof d.profile !== "object") { window.alert(t.importBad); return; }
    if (!window.confirm(t.importConfirm)) return;
    const p = d.profile, v = d.vaccines || {}, r = d.records || {};
    setBasic({ ...emptyBasic, ...p, city: normalizeCity(p.city), chronic: p.chronic || {} });
    setDone(arr(v.done)); setDontKnow(arr(v.dontKnow)); setNotDone(arr(v.notDone)); setDoneDynamic(arr(v.doneDynamic));
    setVaxQuizDone(!!v.quizDone);
    setVaxRecords(arr(r.vaxRecords)); setDonationRecords(arr(r.donationRecords));
    setPlans(arr(d.plans));
    if (LANGS.includes(d.lang)) setLang(d.lang);
    setScreen(p.age ? "app" : "basic");
    window.alert(t.importOk);
  };

  const openMap = filter => { setMapFilter(filter || "all"); setMapCity(basic.city); setMainTab("map"); };
  const exitAdmin = () => {
    if (typeof window !== "undefined") history.replaceState(null, "", window.location.pathname + window.location.search);
    setScreen(basic.age ? "app" : "welcome");
  };

  const t = buildDict(UI, lang);
  const ctx = { lang, t, setLang };

  if (!loaded) {
    return <div className="min-h-[100dvh] bg-paper flex items-center justify-center text-blood-600"><img src="/logo.png" alt="" width={64} height={64} className="animate-pulse" /></div>;
  }

  const nav = [
    { id: "donation", label: t.navDonation, icon: "drop" },
    { id: "vaccines", label: t.navVaccines, icon: "syringe" },
    { id: "map", label: t.navMap, icon: "map" },
    { id: "card", label: t.navCard, icon: "card" },
  ];

  return (
    <LangContext.Provider value={ctx}>
    <PlacesContext.Provider value={places}>
      {screen === "welcome" && <WelcomeScreen onStart={() => setScreen("basic")} onOpenTerms={() => setShowTerms(true)} onImport={importData} />}
      {screen === "basic" && <BasicScreen data={basic} onChange={setBasic} onBack={() => setScreen("welcome")} onNext={() => { setScreen("app"); setMainTab("donation"); }} />}
      {screen === "quiz" && (
        <VaccineQuiz done={quizDone} dontKnow={quizDk} notDone={quizNot}
          onChange={{ setDone: setQuizDone, setDk: setQuizDk, setNot: setQuizNot }}
          onFinish={finishQuiz} onBack={() => setScreen("app")} />
      )}
      {screen === "admin" && <AdminScreen recMode={recMode} recItems={recItems} onItemsChange={setRecItems} places={places} placeOverrides={placeOverrides} onPlacesChange={setPlaceOverrides} onExit={exitAdmin} />}
      {screen === "app" && (
        <div className="flex flex-col max-w-md mx-auto bg-paper overflow-hidden print-full md:border-x md:border-stone-200" style={{ height: "100dvh" }}>
          {mainTab === "donation" && (
            <DonationScreen basic={basic} donationRecords={donationRecords} plans={plans} recItems={recItems} itks={itks}
              onLogDonation={() => setSheet("addDonation")} onPlan={() => setSheet("plan:donation")}
              onCompletePlan={completePlan} onDeletePlan={deletePlan} onOpenMap={openMap} />
          )}
          {mainTab === "vaccines" && (
            <VaccinationScreen basic={basic} vaxQuizDone={vaxQuizDone} done={done} dontKnow={dontKnow} notDone={notDone}
              doneDynamic={doneDynamic} onToggleDone={toggleVaxDone} onStartQuiz={startQuiz}
              plans={plans} onPlan={() => setSheet("plan:vaccine")} onCompletePlan={completePlan} onDeletePlan={deletePlan}
              recItems={recItems} onOpenMap={openMap} />
          )}
          {mainTab === "map" && <MapScreen basic={basic} recItems={recItems} filter={mapFilter} onFilterChange={setMapFilter} city={mapCity} onCityChange={setMapCity} />}
          {mainTab === "card" && (
            <JournalScreen basic={basic} onChange={setBasic} vaxRecords={vaxRecords} donationRecords={donationRecords}
              onAddDonationClick={() => setSheet("addDonation")} onAddVaccineClick={() => setSheet("addVaccine")}
              onSetVaxDate={setVaxDate} onDeleteDonation={deleteDonation} onDeleteVax={deleteVax}
              onFullReset={fullReset}
              onExport={exportData} onImport={importData} onOpenTerms={() => setShowTerms(true)} />
          )}
          <nav className="bg-paper border-t border-stone-200 flex px-1 pt-1 flex-shrink-0 no-print" style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}>
            {nav.map(tab => {
              const active = mainTab === tab.id;
              const color = "text-pine-700";
              return (
                <button key={tab.id} onClick={() => setMainTab(tab.id)} aria-current={active ? "page" : undefined}
                  className={`flex-1 flex flex-col items-center gap-0.5 py-1.5 transition-colors ${active ? color : "text-stone-400 hover:text-stone-700"}`}>
                  <Icon name={tab.icon} className="w-[22px] h-[22px]" strokeWidth={active ? 2 : 1.6} />
                  <span className={`text-[11px] ${active ? "font-semibold" : "font-medium"}`}>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      )}
      {sheet === "addDonation" && <AddDonationSheet onClose={() => setSheet(null)} onAdd={addDonation} />}
      {sheet === "addVaccine" && <AddVaccineSheet onClose={() => setSheet(null)} onAdd={addVaccine} />}
      {showTerms && <TermsSheet onClose={() => setShowTerms(false)} />}
      {sheet?.startsWith("plan:") && <AddPlanSheet initialType={sheet.split(":")[1]} onClose={() => setSheet(null)} onAdd={addPlan} />}
    </PlacesContext.Provider>
    </LangContext.Provider>
  );
}
