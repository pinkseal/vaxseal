// ─── VACCINATION CONTENT ─────────────────────────────────────────────────────
import { tx } from "../lib/i18n.jsx";

const T = (ru, en, sr) => ({ ru, en, sr });

const VACCINES = [
  { id: "bcg", label: T("БЦЖ (туберкулёз)", "BCG (tuberculosis)", "BCG (tuberkuloza)"), hint: T("Шрам на левом плече — это оно", "A scar on the upper left arm means you had it", "Ožiljak na levom ramenu — to je to"),
    info: { ages: T("При рождении, в СНГ — ревакцинация в 7 лет", "At birth; in post-Soviet countries also at age 7", "Na rođenju, u zemljama ZND revakcinacija sa 7 godina"), who: T("Всем новорождённым. В СНГ была обязательной.", "All newborns. It was mandatory in post-Soviet countries.", "Svim novorođenčadima. U zemljama ZND je bila obavezna."), booster: T("Взрослым не нужна", "Not needed in adults", "Nije potrebna u odraslom dobu"), note: T("Если есть шрам на плече — почти наверняка была.", "If you have the scar, you almost certainly had it.", "Ako postoji ožiljak — skoro sigurno je primljena.") } },
  { id: "dtp", label: T("АКДС / АДС-М (столбняк, дифтерия)", "DTP / Td (tetanus, diphtheria)", "DTP / Td (tetanus, difterija)"), hint: T("Столбняк, дифтерия, коклюш", "Tetanus, diphtheria, whooping cough", "Tetanus, difterija, veliki kašalj"),
    info: { ages: T("3, 4, 5 мес → 18 мес → 7 лет → 14 лет → каждые 10 лет", "3, 4, 5 months → 18 months → 7 → 14 years → every 10 years", "3, 4, 5 mes → 18 mes → 7 god → 14 god → na svakih 10 godina"), who: T("Всем. Ревакцинация каждые 10 лет.", "Everyone. Booster every 10 years.", "Svima. Revakcinacija na svakih 10 godina."), booster: T("Каждые 10 лет обязательно", "Every 10 years", "Obavezno na svakih 10 godina"), note: T("Самая часто пропускаемая прививка у взрослых эмигрантов.", "The vaccine adult immigrants miss most often.", "Vakcina koju odrasli emigranti najčešće preskaču.") } },
  { id: "mmr", label: T("Корь / краснуха / паротит", "Measles / mumps / rubella (MMR)", "Morbili / rubela / zauške (MMR)"), hint: T("КПК — обычно 2 дозы в детстве", "Usually 2 doses in childhood", "Obično 2 doze u detinjstvu"),
    info: { ages: T("12 месяцев и 6 лет (2 дозы)", "12 months and 6 years (2 doses)", "12 meseci i 6 godina (2 doze)"), who: T("Всем детям. Взрослым без прививки — 2 дозы.", "All children. Unvaccinated adults need 2 doses.", "Svoj deci. Odraslima bez vakcine — 2 doze."), booster: T("Не нужна, если было 2 дозы", "Not needed after 2 doses", "Nije potrebna ako su primljene 2 doze"), note: T("В Сербии бывают вспышки кори — проверь, что у тебя 2 дозы.", "Serbia has measles outbreaks from time to time: make sure you have 2 doses.", "U Srbiji se povremeno javljaju izbijanja morbila — proveri da imaš 2 doze.") } },
  { id: "hepb", label: T("Гепатит B", "Hepatitis B", "Hepatitis B"), hint: T("3 дозы, часто делали в школе", "3 doses, often given at school", "3 doze, često primljeno u školi"),
    info: { ages: T("При рождении, 1 мес, 6 мес (или в школьном возрасте)", "At birth, 1 and 6 months (or at school age)", "Na rođenju, 1. i 6. mesec (ili u školskom uzrastu)"), who: T("В нацкалендари стран СНГ ввели в 1996–2000 годах. Если родился раньше — возможно, не делал.", "Added to post-Soviet national schedules in 1996–2000. If you were born earlier, you may not have had it.", "U kalendare zemalja ZND uvedena je 1996–2000. Ako si rođen/a ranije — možda nisi primio/la."), booster: T("Обычно не нужен при полном курсе из 3 доз", "Usually not needed after the full 3-dose course", "Obično nije potreban uz punu seriju od 3 doze"), note: T("Сдай анализ на anti-HBs, чтобы проверить иммунитет.", "An anti-HBs test shows whether you're immune.", "Uradi analizu na anti-HBs da proveriš imunitet.") } },
  { id: "polio", label: T("Полиомиелит", "Polio", "Dečja paraliza (polio)"), hint: T("Капли или укол в детстве", "Drops or a shot in childhood", "Kapi ili injekcija u detinjstvu"),
    info: { ages: T("3, 4, 5 мес → 18 мес → 14 лет", "3, 4, 5 months → 18 months → 14 years", "3, 4, 5 mes → 18 mes → 14 god"), who: T("Всем детям. Взрослым без прививки — 3 дозы.", "All children. Unvaccinated adults need 3 doses.", "Svoj deci. Odraslima bez vakcine — 3 doze."), booster: T("Обычно не нужен после полного курса", "Usually not needed after the full course", "Obično nije potrebna uz punu seriju"), note: T("Большинство приехавших из СНГ привиты.", "Most people from post-Soviet countries are vaccinated.", "Većina ljudi iz zemalja ZND je vakcinisana.") } },
  { id: "varicella", label: T("Ветрянка", "Chickenpox (varicella)", "Vodene boginje (varičela)"), hint: T("Прививка или болел в детстве", "Vaccinated or had it as a child", "Vakcina ili preležano u detinjstvu"),
    info: { ages: T("12–18 месяцев (2 дозы)", "12–18 months (2 doses)", "12–18 meseci (2 doze)"), who: T("Тем, кто не болел и не привит.", "Anyone who hasn't had it or the vaccine.", "Onima koji nisu preležali ni vakcinisani."), booster: T("2 дозы, если не болел", "2 doses if you never had it", "2 doze ako nije preležano"), note: T("Если болел в детстве — иммунитет на всю жизнь.", "Having had it gives lifelong immunity.", "Ako je preležano — imunitet je doživotan.") } },
  { id: "flu", label: T("Грипп", "Flu", "Grip"), hint: T("Делал в последние 12 месяцев", "Had it in the last 12 months", "Primljena u poslednjih 12 meseci"),
    info: { ages: T("Ежегодно, с 6 месяцев", "Every year, from 6 months", "Godišnje, od 6. meseca"), who: T("Всем, особенно 60+, беременным, людям с хроническими болезнями.", "Everyone, especially people over 60, pregnant women and people with chronic illness.", "Svima, posebno 60+, trudnicama, hroničnim bolesnicima."), booster: T("Каждый год — вирус меняется", "Every year: the virus changes", "Svake godine — virus se menja"), note: T("Сезон прививок: октябрь–декабрь.", "Vaccination season: October–December.", "Sezona vakcinacije: oktobar–decembar.") } },
  { id: "covid", label: T("COVID-19", "COVID-19", "COVID-19"), hint: T("Любая вакцина", "Any vaccine", "Bilo koja vakcina"),
    info: { ages: T("С 12 лет (курс + бустеры)", "From 12 (primary course + boosters)", "Od 12 godina (serija + buster)"), who: T("Особенно важно для 60+ и людей с хроническими болезнями.", "Especially important over 60 and with chronic illness.", "Posebno važno za 60+ i hronične bolesnike."), booster: T("По рекомендациям ВОЗ", "As recommended by WHO", "Prema preporukama SZO"), note: T("Уточняй доступность в Доме здравља.", "Ask your Dom zdravlja about availability.", "Proveri dostupnost u Domu zdravlja.") } },
  { id: "hpv", label: T("ВПЧ (HPV)", "HPV", "HPV"), hint: T("Вирус папилломы человека", "Human papillomavirus", "Humani papiloma virus"),
    info: { ages: T("9–14 лет (идеально), до 26 (рекомендовано), 27–45 (по показаниям)", "9–14 ideal, up to 26 recommended, 27–45 case by case", "9–14 idealno, do 26 preporučeno, 27–45 po indikacijama"), who: T("Женщинам и мужчинам до 26 лет. 27–45 — обсудить с врачом.", "Women and men up to 26. Aged 27–45: discuss with a doctor.", "Ženama i muškarcima do 26. Od 27–45 — razgovaraj sa lekarom."), booster: T("2 дозы (до 15 лет) или 3 дозы", "2 doses (under 15) or 3 doses", "2 doze (do 15) ili 3 doze"), note: T("Защищает от рака шейки матки, горла и аноректального рака.", "Protects against cervical, throat and anal cancer.", "Štiti od raka grlića materice, grla i anorektalnog raka.") } },
];

export function vaccinesData(lang) {
  return VACCINES.map(v => ({
    id: v.id,
    label: tx(v.label, lang),
    hint: tx(v.hint, lang),
    info: Object.fromEntries(Object.entries(v.info).map(([k, val]) => [k, tx(val, lang)])),
  }));
}

const CHRONIC = [
  { key: "diabetes", label: T("Диабет", "Diabetes", "Dijabetes"),
    vaxNote: T("Особенно нужны прививки от гриппа и пневмококка. При декомпенсации вакцинацию откладывают.", "Flu and pneumococcal vaccines are especially important. Vaccination is postponed while sugar is uncontrolled.", "Posebno su važne vakcine protiv gripa i pneumokoka. Kod dekompenzacije vakcinacija se odlaže."),
    donNote: T("Инсулинозависимый диабет — постоянный отвод от донорства в Сербии. На таблетках — решает врач.", "Insulin-dependent diabetes is a permanent deferral in Serbia. On tablets, the doctor decides.", "Insulin-zavisni dijabetes je trajno odbijanje. Na tabletama — odlučuje lekar.") },
  { key: "heart", label: T("Болезни сердца / гипертония", "Heart disease / hypertension", "Srčana oboljenja / hipertenzija"),
    vaxNote: T("Важны прививки от гриппа и пневмококка. Гипертония — не противопоказание.", "Flu and pneumococcal vaccines matter. Hypertension is not a contraindication.", "Važne su vakcine protiv gripa i pneumokoka. Hipertenzija nije kontraindikacija."),
    donNote: T("ИБС, инфаркт, пороки клапанов — постоянный отвод. Контролируемое давление до 180/100 допускается.", "Coronary disease, heart attack and valve disease are permanent deferrals. Controlled pressure up to 180/100 is acceptable.", "Koronarna bolest, infarkt i bolesti zalistaka su trajno odbijanje. Kontrolisan pritisak do 180/100 je prihvatljiv.") },
  { key: "asthma", label: T("Астма / ХОБЛ", "Asthma / COPD", "Astma / HOBP"),
    vaxNote: T("Настоятельно рекомендованы грипп и пневмококк, вне обострения.", "Flu and pneumococcal vaccines are strongly advised, outside flare-ups.", "Preporučuju se grip i pneumokok, van pogoršanja."),
    donNote: T("В Сербии астма и ХОБЛ — постоянный отвод от донорства.", "In Serbia, asthma and COPD are permanent deferrals.", "U Srbiji su astma i HOBP trajno odbijanje.") },
  { key: "thyroid", label: T("Болезни щитовидной железы", "Thyroid disease", "Bolesti štitne žlezde"),
    vaxNote: T("Не противопоказание к прививкам.", "Not a contraindication for vaccines.", "Nije kontraindikacija za vakcinaciju."),
    donNote: T("Гипо- и гипертиреоз — постоянный отвод по сербскому Правилнику.", "Hypo- and hyperthyroidism are permanent deferrals under the Serbian rulebook.", "Hipo- i hipertireoza su trajno odbijanje po Pravilniku.") },
  { key: "immuno", label: T("Иммунодефицит / иммуносупрессия", "Immunodeficiency / immunosuppression", "Imunodeficijencija / imunosupresija"),
    vaxNote: T("Живые вакцины (КПК, ветрянка, БЦЖ) могут быть противопоказаны. Обязательно к врачу.", "Live vaccines (MMR, chickenpox, BCG) may be contraindicated. See a doctor.", "Žive vakcine (MMR, varičela, BCG) mogu biti kontraindikovane. Obavezno lekar."),
    donNote: T("Как правило, отвод. Обсуди с врачом центра.", "Usually a deferral; discuss with the centre's doctor.", "Po pravilu odbijanje; razgovaraj sa lekarom.") },
  { key: "allergy", label: T("Тяжёлые аллергии", "Severe allergies", "Teške alergije"),
    vaxNote: T("Если была анафилаксия на компонент вакцины — прививка под наблюдением.", "If you had anaphylaxis to a vaccine ingredient, get vaccinated under supervision.", "Ako je bilo anafilakse na sastojak vakcine — vakcinacija pod nadzorom."),
    donNote: T("Острая аллергия — отвод 15 дней. Сезонная вне обострения обычно не мешает.", "Acute allergy: 15-day deferral. Seasonal allergy outside flare-ups is usually fine.", "Akutna alergija — 15 dana. Sezonska van pogoršanja obično nije prepreka.") },
];

export function chronicConditionsData(lang) {
  return CHRONIC.map(c => ({ key: c.key, label: tx(c.label, lang), vaxNote: tx(c.vaxNote, lang), donNote: tx(c.donNote, lang) }));
}

export function getRecommendations(age, done, dontKnow, notDone = [], lang = "ru") {
  const L = (ru, en, sr) => tx({ ru, en, sr }, lang);
  const st = (id, def = "check") => done.includes(id) ? "ok" : notDone.includes(id) ? "needed" : def;
  const recs = [];
  vaccinesData(lang).filter(v => !(v.id === "hpv" && age > 45)).forEach(v => {
    if (v.id === "bcg") recs.push({ ...v, status: st("bcg", "ok"), why: L("Обязательна в Сербии для детей. Взрослым из СНГ обычно ничего делать не нужно.", "Mandatory for children in Serbia. Adults from post-Soviet countries usually need nothing.", "Obavezna za decu u Srbiji. Odraslima obično ništa nije potrebno."), interval: L("Однократно в детстве", "Once in childhood", "Jednom u detinjstvu"), cost: L("Бесплатно", "Free", "Besplatno") });
    if (v.id === "dtp") recs.push({ ...v, status: done.includes("dtp") && age <= 28 ? "ok" : done.includes("dtp") ? "booster" : st("dtp", "needed"), why: done.includes("dtp") && age > 28 ? L("Взрослым нужна ревакцинация Td каждые 10 лет. Если последняя доза была в школе — срок давно вышел.", "Adults need a Td booster every 10 years. If your last dose was at school, it's overdue.", "Odraslima je potrebna Td revakcinacija na 10 godina. Ako je poslednja bila u školi — rok je istekao.") : L("Ревакцинация каждые 10 лет. Самая часто пропускаемая прививка у взрослых.", "Booster every 10 years. The vaccine adults miss most often.", "Revakcinacija na 10 godina. Najčešće preskočena vakcina kod odraslih."), interval: L("Каждые 10 лет", "Every 10 years", "Na svakih 10 godina"), cost: L("Бесплатно по страховке", "Free with insurance", "Besplatno uz osiguranje") });
    if (v.id === "mmr") recs.push({ ...v, status: done.includes("mmr") && age > 35 ? "booster" : st("mmr"), why: done.includes("mmr") && age > 35 ? L("Вторую дозу КПК в СНГ ввели в конце 90-х — у тебя может быть только одна. Сделай вторую дозу или анализ на IgG к кори.", "The second MMR dose was added in the late 1990s, so you may have only one. Get a second dose or a measles IgG test.", "Druga doza MMR uvedena je krajem 90-ih — možda imaš samo jednu. Primi drugu dozu ili uradi IgG na morbile.") : L("В Сербии бывают вспышки кори. Нужно 2 дозы — если не уверен, сдай антитела.", "Serbia has measles outbreaks. You need 2 doses; if unsure, test for antibodies.", "U Srbiji ima izbijanja morbila. Potrebne su 2 doze — ako nisi siguran/na, uradi antitela."), interval: L("2 дозы, если не было", "2 doses if missing", "2 doze ako nisu primljene"), cost: L("Бесплатно по страховке", "Free with insurance", "Besplatno uz osiguranje") });
    if (v.id === "hepb") recs.push({ ...v, status: st("hepb"), why: L("3 дозы. В странах СНГ ввели в календарь в 1996–2000 — если родился раньше, возможно, не делал. Сдай анализ на anti-HBs.", "3 doses. Added to post-Soviet schedules in 1996–2000; if born earlier you may not have it. Get an anti-HBs test.", "3 doze. U zemljama ZND uvedena 1996–2000 — ako si rođen/a ranije, možda je nemaš. Uradi anti-HBs."), interval: L("0–1–6 мес", "0–1–6 months", "0–1–6 meseci"), cost: L("Бесплатно для групп риска", "Free for risk groups", "Besplatno za rizične grupe") });
    if (v.id === "polio") recs.push({ ...v, status: st("polio", "ok"), why: L("Большинство из СНГ привиты в детстве.", "Most people from post-Soviet countries were vaccinated as children.", "Većina iz zemalja ZND je vakcinisana u detinjstvu."), interval: L("Полный курс однократно", "One full course", "Puna serija jednom"), cost: L("Бесплатно", "Free", "Besplatno") });
    if (v.id === "varicella") recs.push({ ...v, status: st("varicella", "ok"), why: L("Если болел — иммунитет на всю жизнь. Если нет — 2 дозы.", "If you had it, you're immune for life. If not, 2 doses.", "Ako je preležano — doživotno. Ako nije — 2 doze."), interval: L("2 дозы", "2 doses", "2 doze"), cost: L("Платно", "Paid", "Plaća se") });
    if (v.id === "flu") recs.push({ ...v, status: done.includes("flu") ? "ok" : "needed", why: L("Ежегодно, сезон — октябрь–декабрь. Бесплатно для 65+ и групп риска.", "Every year, season October–December. Free for 65+ and risk groups.", "Svake godine, sezona oktobar–decembar. Besplatno za 65+ i rizične grupe."), interval: L("Каждый год", "Every year", "Svake godine"), cost: L("Бесплатно / платно", "Free / paid", "Besplatno / plaća se") });
    if (v.id === "covid") recs.push({ ...v, status: st("covid", "check"), why: L("По рекомендациям ВОЗ, особенно 60+.", "As WHO recommends, especially over 60.", "Prema SZO, posebno 60+."), interval: L("По рекомендациям ВОЗ", "As WHO recommends", "Prema SZO"), cost: L("Бесплатно", "Free", "Besplatno") });
    if (v.id === "hpv") recs.push({ ...v, status: st("hpv", age <= 26 ? "needed" : "check"), why: age <= 26 ? L("Настоятельно рекомендуется до 26 лет. В СНГ почти не делали.", "Strongly recommended up to 26. Rarely given in post-Soviet countries.", "Izričito se preporučuje do 26. U zemljama ZND se skoro nije davala.") : L("После 26 — обсуди с врачом. Эффективна до 45 лет.", "After 26, discuss with a doctor. Effective up to 45.", "Posle 26 — razgovaraj sa lekarom. Efikasna do 45."), interval: age <= 15 ? L("2 дозы", "2 doses", "2 doze") : L("3 дозы: 0–2–6 мес", "3 doses: 0–2–6 months", "3 doze: 0–2–6 meseci"), cost: L("Бесплатно до 19 лет, дальше платно", "Free up to 19, paid after", "Besplatno do 19, posle se plaća") });
  });
  return recs;
}

// Does a vaccine delay blood donation? (Serbian rulebook 2012)
export const LIVE_VACCINES = ["bcg", "mmr", "varicella"];

const EMERGENCY = [
  { id: "dog_bite", icon: "bite", urgent: true,
    title: T("Укусила собака или кошка", "Dog or cat bite", "Ujeo pas ili mačka"),
    subtitle: T("Риск бешенства и столбняка", "Rabies and tetanus risk", "Rizik od besnila i tetanusa"),
    action: T("Сразу промой рану водой с мылом 15 минут. Обратись в скорую В ТОТ ЖЕ ДЕНЬ — бешенство смертельно, но предотвратимо вовремя сделанной прививкой.", "Wash the wound with soap and water for 15 minutes. Go to emergency THE SAME DAY: rabies is fatal but preventable with timely vaccination.", "Odmah operi ranu vodom i sapunom 15 minuta. Javi se hitnoj ISTOG DANA — besnilo je smrtonosno, ali sprečivo."),
    vaccines: [
      { name: T("Антирабическая вакцина", "Rabies vaccine", "Antirabična vakcina"), detail: T("Курс из нескольких доз (0–3–7–14–28 дней). Начать как можно скорее.", "Several doses (days 0–3–7–14–28). Start as soon as possible.", "Više doza (0–3–7–14–28 dana). Počni što pre."), critical: true },
      { name: T("Столбнячный анатоксин", "Tetanus toxoid", "Tetanusni anatoksin"), detail: T("Если последняя прививка была более 5 лет назад или неизвестна.", "If your last shot was more than 5 years ago or unknown.", "Ako je poslednja bila pre više od 5 godina ili nepoznato."), critical: true },
      { name: T("Антирабический иммуноглобулин", "Rabies immunoglobulin", "Antirabični imunoglobulin"), detail: T("При глубоких укусах — вместе с вакциной.", "For deep bites, together with the vaccine.", "Kod dubokih ujeda — uz vakcinu."), critical: false },
    ],
    where: T("Скорая помощь, антирабическая служба", "Emergency department, rabies clinic", "Hitna pomoć, antirabična služba"), whereQuery: "antirabicna ambulanta" },
  { id: "rusty_nail", icon: "nail", urgent: true,
    title: T("Порезался / наступил на гвоздь", "Cut or stepped on a nail", "Posekao/la se ili nagazio/la ekser"),
    subtitle: T("Риск столбняка", "Tetanus risk", "Rizik od tetanusa"),
    action: T("Промой рану, удали грязь. Глубокие грязные раны опасны столбняком. Обратись в течение 24 часов.", "Clean the wound and remove dirt. Deep dirty wounds carry tetanus risk. Get seen within 24 hours.", "Operi ranu, ukloni prljavštinu. Duboke prljave rane nose rizik od tetanusa. Javi se u roku od 24 sata."),
    vaccines: [
      { name: T("Столбнячный анатоксин (Td)", "Tetanus toxoid (Td)", "Tetanusni anatoksin (Td)"), detail: T("Более 5 лет с последней прививки — нужна доза. Более 10 лет или неизвестно — обязательно.", "Over 5 years since your last shot: get a dose. Over 10 or unknown: definitely.", "Više od 5 godina — potrebna doza. Više od 10 ili nepoznato — obavezno."), critical: true },
      { name: T("Противостолбнячный иммуноглобулин", "Tetanus immunoglobulin", "Antitetanusni imunoglobulin"), detail: T("При обширных загрязнённых ранах и неизвестном статусе.", "For large dirty wounds with unknown status.", "Kod velikih zaprljanih rana i nepoznatog statusa."), critical: false },
    ],
    where: T("Скорая помощь, Дом здравља", "Emergency, Dom zdravlja", "Hitna pomoć, Dom zdravlja"), whereQuery: "hitna pomoc" },
  { id: "tick_bite", icon: "tick", urgent: false,
    title: T("Укусил клещ", "Tick bite", "Ujed krpelja"),
    subtitle: T("Риск энцефалита и боррелиоза", "Encephalitis and Lyme disease risk", "Rizik od encefalitisa i borelioze"),
    action: T("Аккуратно удали клеща пинцетом. Следи за местом укуса 2–4 недели: кольцевое покраснение — повод идти к врачу.", "Remove the tick carefully with tweezers. Watch the spot for 2–4 weeks: a ring-shaped rash means see a doctor.", "Pažljivo ukloni krpelja pincetom. Prati mesto 2–4 nedelje: prstenasto crvenilo — idi lekaru."),
    vaccines: [
      { name: T("Вакцина от клещевого энцефалита", "Tick-borne encephalitis vaccine", "Vakcina protiv krpeljnog encefalitisa"), detail: T("Профилактика на будущее для тех, кто часто на природе.", "Prevention for the future if you're often outdoors.", "Prevencija ako si često u prirodi."), critical: false },
    ],
    where: T("Институт общественного здоровья, инфекционист", "Public health institute, infectious disease doctor", "Institut za javno zdravlje, infektolog"), whereQuery: "infektolog" },
  { id: "blood_contact", icon: "drop", urgent: true,
    title: T("Контакт с чужой кровью", "Contact with someone's blood", "Kontakt sa tuđom krvlju"),
    subtitle: T("Риск гепатита B и ВИЧ", "Hepatitis B and HIV risk", "Rizik od hepatitisa B i HIV-a"),
    action: T("Промой место. Обратись СРОЧНО — профилактика ВИЧ работает только в первые 72 часа. После такого контакта сдавать кровь нельзя 6 месяцев.", "Wash the area. Go URGENTLY: HIV prophylaxis only works within 72 hours. You can't donate blood for 6 months after such contact.", "Operi mesto. Javi se HITNO — profilaksa HIV-a deluje samo u prva 72 sata. Posle toga ne možeš davati krv 6 meseci."),
    vaccines: [
      { name: T("Вакцина от гепатита B + иммуноглобулин", "Hepatitis B vaccine + immunoglobulin", "Vakcina protiv hepatitisa B + imunoglobulin"), detail: T("Если не привит — в первые 24 часа.", "If unvaccinated, within 24 hours.", "Ako nisi vakcinisan/a — u prva 24 sata."), critical: true },
      { name: T("Постконтактная профилактика ВИЧ (ПКП)", "HIV post-exposure prophylaxis (PEP)", "Postekspoziciona profilaksa HIV-a (PEP)"), detail: T("Курс таблеток, начать в первые 72 часа, лучше в первые 2.", "A course of tablets: start within 72 hours, ideally within 2.", "Terapija tabletama, u prva 72 sata, idealno u prva 2."), critical: true },
    ],
    where: T("Инфекционная клиника", "Infectious diseases clinic", "Klinika za infektivne bolesti"), whereQuery: "klinika za infektivne bolesti" },
];

export function emergencyCasesData(lang) {
  return EMERGENCY.map(c => ({
    ...c,
    title: tx(c.title, lang), subtitle: tx(c.subtitle, lang), action: tx(c.action, lang), where: tx(c.where, lang),
    vaccines: c.vaccines.map(v => ({ ...v, name: tx(v.name, lang), detail: tx(v.detail, lang) })),
  }));
}

export const vaxAndDonation = {
  title: T("Прививки и донорство", "Vaccines and blood donation", "Vakcine i davanje krvi"),
  text: T("По сербским правилам после инактивированных вакцин (грипп, столбняк, COVID, плановый гепатит) сдавать кровь можно, если хорошо себя чувствуешь. После живых (КПК, БЦЖ, ветрянка, жёлтая лихорадка) — через 4 недели, после вакцины от бешенства — через год.",
    "Under Serbian rules you can donate after inactivated vaccines (flu, tetanus, COVID, routine hepatitis) if you feel well. After live vaccines (MMR, BCG, chickenpox, yellow fever) wait 4 weeks; after a rabies vaccine, one year.",
    "Po srpskim pravilima posle inaktivisanih vakcina (grip, tetanus, COVID, redovni hepatitis) možeš davati krv ako se dobro osećaš. Posle živih (MMR, BCG, varičela, žuta groznica) — 4 nedelje, posle vakcine protiv besnila — godinu dana."),
};
