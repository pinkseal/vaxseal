// Adult vaccination: one card per vaccine, all built on the same template
// (type, indications, primary course, booster, special groups,
// contraindications, missed dose, blood donation after it).
// Based on the Serbian immunisation guidance (Batut 2026), the programme for
// 2027–2029 (Sl. glasnik RS 71/2026) and WHO position papers.
// Revised after a doctor's review on 2026-12-17. Where funding or exact terms
// still need checking, the text sends the reader to their doctor.
// Reference only — the doctor decides.

const T = (ru, en, sr) => ({ ru, en, sr });

export const ADULT_SOURCE_KEYS = ["batut2026", "batutImmunization", "program2027", "whoPositions", "whoCatchUp", "alims"];

// Field order and labels (labels live in ui.js under these keys).
export const ADULT_FIELDS = [
  ["type", "adultType"],
  ["who", "adultWho"],
  ["course", "adultCourse"],
  ["booster", "adultBooster"],
  ["special", "adultSpecial"],
  ["contra", "adultContra"],
  ["missed", "adultMissed"],
  ["donation", "adultDonation"],
];

const INACTIVATED_DONATION = T(
  "Обычно без отвода, если хорошо себя чувствуешь. Скажи врачу центра о прививке.",
  "Usually no deferral if you feel well. Tell the centre's doctor about the vaccine.",
  "Obično bez odbijanja ako se dobro osećaš. Reci lekaru centra za vakcinu.",
);
const LIVE_DONATION = T("4 недели от даты прививки.", "4 weeks from the vaccination date.", "4 nedelje od datuma vakcinacije.");
const MISSED_GENERIC = T(
  "Курс заново не начинают: засчитывают сделанные дозы и продолжают.",
  "The course is not restarted: doses already given count and you carry on.",
  "Serija se ne počinje ispočetka: primljene doze se računaju i nastavlja se.",
);
const LIVE_CONTRA = T(
  "Живая вакцина: противопоказана при беременности и при некоторых иммунодефицитах и лечении, подавляющем иммунитет. Тяжёлая аллергия на прошлую дозу.",
  "Live vaccine: not given in pregnancy or with some immune deficiencies and immunosuppressive treatment. Severe allergy to a previous dose.",
  "Živa vakcina: kontraindikovana u trudnoći i kod nekih imunodeficijencija i imunosupresivne terapije. Teška alergija na prethodnu dozu.",
);
const BASIC_CONTRA = T(
  "Тяжёлая аллергическая реакция на прошлую дозу или компонент вакцины. При температуре и остром заболевании прививку откладывают.",
  "A severe allergic reaction to a previous dose or a vaccine ingredient. Vaccination is postponed during fever or acute illness.",
  "Teška alergijska reakcija na prethodnu dozu ili sastojak vakcine. Kod temperature i akutne bolesti vakcinacija se odlaže.",
);

// category: mandatory | recommended | risk | occupational | travel
// minAge / maxAge mark the card as "relevant for you" for the user's age.
export const adultBoosters = [
  {
    id: "td",
    category: "mandatory",
    minAge: 18,
    name: T("Столбняк, дифтерия, коклюш (Td, Tdap, TT)", "Tetanus, diphtheria, pertussis (Td, Tdap, TT)", "Tetanus, difterija, veliki kašalj (Td, Tdap, TT)"),
    type: T(
      "Анатоксины. Td (dT) — столбняк и дифтерия; Tdap — ещё и коклюш; TT — только столбняк.",
      "Toxoids. Td (dT) covers tetanus and diphtheria; Tdap adds pertussis; TT is tetanus only.",
      "Anatoksini. Td (dT) — tetanus i difterija; Tdap — i veliki kašalj; TT — samo tetanus.",
    ),
    who: T("Всем взрослым. В Сербии иммунизация взрослых против столбняка входит в программу.", "All adults. In Serbia, adult tetanus immunisation is part of the programme.", "Svim odraslima. U Srbiji je imunizacija odraslih protiv tetanusa deo programa."),
    course: T(
      "Если прививок не было или документов нет — первичный курс из 3 доз по схеме, которую назначит врач.",
      "If you were never vaccinated or have no records: a 3-dose primary course on the schedule your doctor sets.",
      "Ako nisi vakcinisan/a ili nemaš podatke — osnovna serija od 3 doze po šemi koju odredi lekar.",
    ),
    booster: T(
      "Ревакцинация по национальной схеме (часто раз в 10 лет). Какой препарат (Td, Tdap или TT) — решает врач.",
      "Boosters follow the national schedule (often every 10 years). The doctor chooses Td, Tdap or TT.",
      "Revakcinacija po nacionalnoj šemi (često na 10 godina). Lekar bira Td, Tdap ili TT.",
    ),
    special: T(
      "Беременность: Tdap в каждую беременность, срок назначает гинеколог по действующей программе — антитела матери защищают младенца от коклюша. Травма: см. «Экстренная профилактика» — там отдельный порядок.",
      "Pregnancy: Tdap in every pregnancy, timed by your gynaecologist under the current programme; the mother's antibodies protect the baby from whooping cough. Injury: see Emergency prophylaxis, which has its own steps.",
      "Trudnoća: Tdap u svakoj trudnoći, termin određuje ginekolog po važećem programu — antitela majke štite bebu od velikog kašlja. Povreda: vidi „Hitna profilaksa”.",
    ),
    contra: BASIC_CONTRA,
    missed: MISSED_GENERIC,
    donation: INACTIVATED_DONATION,
  },
  {
    id: "hepb",
    category: "risk",
    name: T("Гепатит B", "Hepatitis B", "Hepatitis B"),
    type: T("Рекомбинантная вакцина.", "Recombinant vaccine.", "Rekombinantna vakcina."),
    who: T(
      "Тем, кто не привит; особенно медработникам, людям на гемодиализе, с болезнями печени, диабетом, при контакте с кровью и в семьях носителей.",
      "Anyone unvaccinated; especially healthcare workers, people on haemodialysis, with liver disease or diabetes, with blood exposure, and household contacts of carriers.",
      "Nevakcinisanima; posebno zdravstvenim radnicima, osobama na hemodijalizi, sa bolestima jetre, dijabetesom, izloženim krvi i ukućanima nosilaca.",
    ),
    course: T("3 дозы: 0–1–6 месяцев.", "3 doses at 0, 1 and 6 months.", "3 doze: 0–1–6 meseci."),
    booster: T(
      "Людям с нормальным иммунитетом после полного курса бустер обычно не нужен: снижение антител со временем не означает потерю защиты.",
      "People with a normal immune system usually need no booster after a full course: falling antibody levels don't mean lost protection.",
      "Osobama sa normalnim imunitetom posle pune serije buster obično nije potreban: pad antitela ne znači gubitak zaštite.",
    ),
    special: T(
      "Гемодиализ, иммунодефицит, медработники и люди с контактом с кровью: врач проверяет антитела (anti-HBs) и решает о дополнительных дозах.",
      "Haemodialysis, immune deficiency, healthcare workers and people exposed to blood: the doctor checks antibodies (anti-HBs) and decides on extra doses.",
      "Hemodijaliza, imunodeficijencija, zdravstveni radnici i osobe izložene krvi: lekar proverava antitela (anti-HBs) i odlučuje o dodatnim dozama.",
    ),
    contra: BASIC_CONTRA,
    missed: MISSED_GENERIC,
    donation: T(
      "Возможен отвод до 4 недель после плановой прививки (анализ на HBsAg может быть временно положительным) — уточни в центре.",
      "A deferral of up to 4 weeks after routine vaccination is possible (HBsAg may test positive for a while); ask the centre.",
      "Moguće odbijanje do 4 nedelje posle redovne vakcinacije (HBsAg može biti privremeno pozitivan) — proveri u centru.",
    ),
  },
  {
    id: "mmr",
    category: "recommended",
    name: T("Корь, краснуха, паротит (MMR)", "Measles, mumps, rubella (MMR)", "Male boginje, rubela, zauške (MMR)"),
    type: T("Живая вакцина.", "Live vaccine.", "Živa vakcina."),
    who: T(
      "Если в детстве не было двух доз, нет документов и ты не болел(а) корью. Решение принимают по прививочному анамнезу и показаниям; можно сдать анализ на антитела (IgG).",
      "If you didn't get two doses as a child, have no records and never had measles. The decision depends on your vaccination history; an antibody (IgG) test is an option.",
      "Ako u detinjstvu nisi primio/la dve doze, nemaš podatke i nisi preležao/la male boginje. Odluka zavisi od istorije vakcinacije; može se uraditi test na antitela (IgG).",
    ),
    course: T("Недостающие дозы до двух, с интервалом не меньше 4 недель.", "Missing doses up to two, at least 4 weeks apart.", "Propuštene doze do dve, u razmaku od najmanje 4 nedelje."),
    booster: T("После двух доз ревакцинация не нужна — «бустера раз в 10 лет» нет.", "No booster after two doses; there is no 10-year booster.", "Posle dve doze revakcinacija nije potrebna — nema bustera na 10 godina."),
    special: T("Женщинам лучше привиться до беременности; после прививки около месяца предохраняться.", "Women should get it before pregnancy and avoid getting pregnant for about a month afterwards.", "Ženama je bolje pre trudnoće; posle vakcine oko mesec dana izbegavati trudnoću."),
    contra: LIVE_CONTRA,
    missed: MISSED_GENERIC,
    donation: LIVE_DONATION,
  },
  {
    id: "flu",
    category: "recommended",
    minAge: 65,
    name: T("Грипп", "Influenza", "Grip"),
    type: T("Инактивированная вакцина нового сезона.", "Inactivated vaccine for the current season.", "Inaktivisana vakcina za tekuću sezonu."),
    who: T(
      "Всем желающим. Для отдельных групп риска (хронические болезни, пожилой возраст, жители учреждений социальной защиты и др.) в Сербии иммунизация обязательная — уточни у своего врача, относишься ли ты к ним.",
      "Anyone. For certain risk groups (chronic illness, older age, residents of care homes and others) it is mandatory in Serbia; ask your doctor whether you're in one.",
      "Svima. Za određene rizične grupe (hronične bolesti, stariji uzrast, korisnici ustanova socijalne zaštite i dr.) u Srbiji je obavezna — pitaj lekara da li pripadaš nekoj.",
    ),
    course: T("Одна доза.", "One dose.", "Jedna doza."),
    booster: T("Каждый год осенью: вирус меняется, защита держится несколько месяцев.", "Every autumn: the virus changes and protection lasts a few months.", "Svake jeseni: virus se menja, zaštita traje nekoliko meseci."),
    special: T("Беременным — в любом сроке в сезон гриппа, по решению врача.", "Pregnant women: at any stage during flu season, as the doctor advises.", "Trudnicama — u bilo kom periodu tokom sezone gripa, po odluci lekara."),
    contra: BASIC_CONTRA,
    missed: T("Если пропустил(а) осень — привиться можно и позже в сезоне.", "If you missed the autumn, you can still get it later in the season.", "Ako si propustio/la jesen, možeš se vakcinisati i kasnije u sezoni."),
    donation: INACTIVATED_DONATION,
  },
  {
    id: "pneumo",
    category: "risk",
    minAge: 65,
    name: T("Пневмококк", "Pneumococcus", "Pneumokok"),
    type: T("Конъюгированные вакцины (PCV) и полисахаридная (PPSV23) — у них разный состав и схемы.", "Conjugate vaccines (PCV) and the polysaccharide vaccine (PPSV23) differ in content and schedule.", "Konjugovane vakcine (PCV) i polisaharidna (PPSV23) razlikuju se po sastavu i šemi."),
    who: T("Пожилым и людям с хроническими болезнями сердца, лёгких, почек, печени, диабетом, иммунодефицитом, без селезёнки.", "Older adults and people with chronic heart, lung, kidney or liver disease, diabetes, immune deficiency or no spleen.", "Starijima i osobama sa hroničnim bolestima srca, pluća, bubrega, jetre, dijabetesom, imunodeficijencijom ili bez slezine."),
    course: T("Схему (одна PCV, PCV + PPSV23 и интервал) выбирает врач по возрасту, риску и прошлым дозам.", "The doctor picks the schedule (one PCV, or PCV then PPSV23, and the interval) by age, risk and past doses.", "Lekar bira šemu (jedna PCV ili PCV pa PPSV23 i razmak) prema uzrastu, riziku i ranijim dozama."),
    booster: T("Зависит от препарата и группы риска.", "Depends on the vaccine and risk group.", "Zavisi od vakcine i rizične grupe."),
    contra: BASIC_CONTRA,
    missed: MISSED_GENERIC,
    donation: INACTIVATED_DONATION,
  },
  {
    id: "varicella",
    category: "recommended",
    name: T("Ветряная оспа", "Chickenpox (varicella)", "Ovčije boginje (varičela)"),
    type: T("Живая вакцина.", "Live vaccine.", "Živa vakcina."),
    who: T("Восприимчивым взрослым: не болели и не привиты (при сомнении — анализ на антитела).", "Adults who aren't immune: never had it or the vaccine (if unsure, an antibody test).", "Odraslima koji nisu imuni: nisu preležali ni vakcinisani (ako nisi siguran/na — test antitela)."),
    course: T("Обычно 2 дозы; интервал зависит от препарата.", "Usually 2 doses; the interval depends on the product.", "Obično 2 doze; razmak zavisi od preparata."),
    booster: T("Не нужен.", "Not needed.", "Nije potreban."),
    special: T("Беременность планировать не раньше чем через месяц после прививки.", "Avoid pregnancy for at least a month after vaccination.", "Trudnoću planirati najranije mesec dana posle vakcine."),
    contra: LIVE_CONTRA,
    missed: MISSED_GENERIC,
    donation: LIVE_DONATION,
  },
  {
    id: "hpv",
    category: "recommended",
    maxAge: 45,
    name: T("ВПЧ (вирус папилломы человека)", "HPV", "HPV"),
    type: T("Рекомбинантная вакцина.", "Recombinant vaccine.", "Rekombinantna vakcina."),
    who: T(
      "Женщинам и мужчинам. В 2026 году программу в Сербии расширили: 9–19 лет, 19–26 лет, 27–45 лет — по показаниям специалиста. Точные возрастные границы, бесплатность и право иностранцев уточняй в Доме здравља.",
      "Women and men. In 2026 Serbia expanded the programme: ages 9–19, 19–26, and 27–45 on a specialist's advice. Check exact age limits, funding and eligibility for foreigners at your Dom zdravlja.",
      "Ženama i muškarcima. U 2026. program u Srbiji je proširen: 9–19, 19–26 i 27–45 godina po indikaciji specijaliste. Tačne granice, besplatnost i pravo stranaca proveri u Domu zdravlja.",
    ),
    course: T("2 или 3 дозы в зависимости от возраста начала.", "2 or 3 doses depending on the age you start.", "2 ili 3 doze zavisno od uzrasta na početku."),
    booster: T("Не нужен.", "Not needed.", "Nije potreban."),
    special: T("Вакцина предупреждает инфекцию, но не лечит уже имеющуюся и не отменяет скрининг (мазок, ПАП-тест).", "It prevents infection but doesn't treat an existing one or replace screening (Pap test).", "Sprečava infekciju, ali ne leči postojeću i ne zamenjuje skrining (PAPA test)."),
    contra: T("Тяжёлая аллергия на прошлую дозу. В беременность не вводят — курс откладывают.", "Severe allergy to a previous dose. Not given in pregnancy; the course is postponed.", "Teška alergija na prethodnu dozu. Ne daje se u trudnoći — serija se odlaže."),
    missed: MISSED_GENERIC,
    donation: INACTIVATED_DONATION,
  },
  {
    id: "hepa",
    category: "risk",
    name: T("Гепатит A", "Hepatitis A", "Hepatitis A"),
    type: T("Инактивированная вакцина.", "Inactivated vaccine.", "Inaktivisana vakcina."),
    who: T("Поездки в регионы с высоким риском, хронические болезни печени, некоторые профессии, вспышки.", "Travel to high-risk regions, chronic liver disease, some jobs, outbreaks.", "Putovanja u rizična područja, hronične bolesti jetre, neka zanimanja, epidemije."),
    course: T("2 дозы с интервалом 6–12 месяцев (по препарату).", "2 doses 6–12 months apart (depends on product).", "2 doze u razmaku 6–12 meseci (po preparatu)."),
    booster: T("Обычно не нужен.", "Usually not needed.", "Obično nije potreban."),
    contra: BASIC_CONTRA,
    missed: MISSED_GENERIC,
    donation: INACTIVATED_DONATION,
  },
  {
    id: "mening",
    category: "risk",
    name: T("Менингококк (MenACWY, MenB)", "Meningococcus (MenACWY, MenB)", "Meningokok (MenACWY, MenB)"),
    type: T("Конъюгированная (MenACWY) и рекомбинантная (MenB) — это разные вакцины.", "Conjugate (MenACWY) and recombinant (MenB) — two different vaccines.", "Konjugovana (MenACWY) i rekombinantna (MenB) — dve različite vakcine."),
    who: T("Нет селезёнки, некоторые иммунодефициты, работа в лаборатории, поездки (в т. ч. хадж), вспышки.", "No spleen, some immune deficiencies, lab work, travel (including Hajj), outbreaks.", "Bez slezine, neke imunodeficijencije, rad u laboratoriji, putovanja (i hadž), epidemije."),
    course: T("Число доз зависит от вакцины и показаний.", "The number of doses depends on the vaccine and the reason.", "Broj doza zavisi od vakcine i indikacije."),
    booster: T("При сохраняющемся риске — по решению врача.", "If the risk continues, as the doctor decides.", "Ako rizik traje — po odluci lekara."),
    contra: BASIC_CONTRA,
    missed: MISSED_GENERIC,
    donation: INACTIVATED_DONATION,
  },
  {
    id: "zoster",
    category: "risk",
    minAge: 50,
    name: T("Опоясывающий лишай (зостер)", "Shingles (zoster)", "Herpes zoster"),
    type: T("Рекомбинантная вакцина.", "Recombinant vaccine.", "Rekombinantna vakcina."),
    who: T("Старшему возрасту и людям с ослабленным иммунитетом — по рекомендации врача.", "Older adults and people with weakened immunity, as the doctor advises.", "Starijima i osobama sa oslabljenim imunitetom, po preporuci lekara."),
    course: T("2 дозы с интервалом 2–6 месяцев.", "2 doses 2–6 months apart.", "2 doze u razmaku 2–6 meseci."),
    booster: T("Не нужен.", "Not needed.", "Nije potreban."),
    contra: BASIC_CONTRA,
    missed: MISSED_GENERIC,
    donation: INACTIVATED_DONATION,
  },
  {
    id: "rsv",
    category: "risk",
    minAge: 60,
    name: T("Респираторно-синцитиальный вирус (RSV)", "Respiratory syncytial virus (RSV)", "Respiratorni sincicijalni virus (RSV)"),
    type: T("Рекомбинантная (белковая) или мРНК-вакцина.", "Recombinant (protein) or mRNA vaccine.", "Rekombinantna (proteinska) ili mRNK vakcina."),
    who: T("Пожилым и людям с хроническими болезнями; беременным — для защиты младенца, в определённый срок. Доступность в Сербии уточняй.", "Older adults and people with chronic illness; pregnant women, at a set stage, to protect the baby. Check availability in Serbia.", "Starijima i hroničnim bolesnicima; trudnicama u određenom periodu, radi zaštite bebe. Dostupnost u Srbiji proveri."),
    course: T("Одна доза.", "One dose.", "Jedna doza."),
    booster: T("Пока не установлен.", "Not yet established.", "Još nije utvrđen."),
    contra: BASIC_CONTRA,
    donation: INACTIVATED_DONATION,
  },
  {
    id: "covid",
    category: "risk",
    name: T("COVID-19", "COVID-19", "COVID-19"),
    type: T("мРНК или белковые вакцины, обновляемые под новые варианты.", "mRNA or protein vaccines, updated for new variants.", "mRNK ili proteinske vakcine, ažurirane za nove varijante."),
    who: T("Прежде всего пожилым, людям с хроническими болезнями и иммунодефицитом, медработникам.", "Mainly older adults, people with chronic illness or immune deficiency, and healthcare workers.", "Pre svega starijima, hroničnim bolesnicima, imunokompromitovanima i zdravstvenim radnicima."),
    course: T("Схема зависит от прошлых доз и препарата.", "The schedule depends on past doses and the product.", "Šema zavisi od ranijih doza i preparata."),
    booster: T("Для групп риска — по действующим рекомендациям, обычно раз в сезон.", "For risk groups, per current advice, usually once a season.", "Za rizične grupe po važećim preporukama, obično jednom u sezoni."),
    contra: BASIC_CONTRA,
    missed: MISSED_GENERIC,
    donation: INACTIVATED_DONATION,
  },
  {
    id: "tbe",
    category: "risk",
    name: T("Клещевой энцефалит", "Tick-borne encephalitis", "Krpeljni encefalitis"),
    type: T("Инактивированная вакцина.", "Inactivated vaccine.", "Inaktivisana vakcina."),
    who: T("Тем, кто много бывает на природе в районах, где есть клещевой энцефалит, и по профессии (лесники и др.).", "People who spend a lot of time outdoors in areas with the disease, and some jobs (forestry and others).", "Osobama koje mnogo borave u prirodi u područjima sa ovom bolešću i nekim zanimanjima (šumari i dr.)."),
    course: T("3 дозы по схеме препарата.", "3 doses on the product's schedule.", "3 doze po šemi preparata."),
    booster: T("Через 3–5 лет, по схеме препарата.", "After 3–5 years, per the product's schedule.", "Posle 3–5 godina, po šemi preparata."),
    contra: BASIC_CONTRA,
    missed: MISSED_GENERIC,
    donation: INACTIVATED_DONATION,
  },
  {
    id: "rabies",
    category: "occupational",
    name: T("Бешенство (до контакта)", "Rabies (before exposure)", "Besnilo (pre izlaganja)"),
    type: T("Инактивированная вакцина.", "Inactivated vaccine.", "Inaktivisana vakcina."),
    who: T("Ветеринарам, работникам с животными, спелеологам, путешественникам в отдалённые районы. После укуса — см. «Экстренная профилактика».", "Vets, animal workers, cavers, travellers to remote areas. After a bite, see Emergency prophylaxis.", "Veterinarima, radnicima sa životinjama, speleolozima, putnicima u udaljena područja. Posle ujeda — vidi „Hitna profilaksa”."),
    course: T("2–3 дозы по схеме, которую назначит врач.", "2–3 doses on the schedule your doctor sets.", "2–3 doze po šemi koju odredi lekar."),
    booster: T("При сохраняющемся риске — по анализу антител.", "If the risk continues, based on an antibody test.", "Ako rizik traje — prema nalazu antitela."),
    contra: BASIC_CONTRA,
    missed: MISSED_GENERIC,
    donation: T("Плановая прививка — обычно без отвода; после укуса — решает врач.", "Pre-exposure: usually no deferral; after a bite, the doctor decides.", "Pre izlaganja — obično bez odbijanja; posle ujeda — odlučuje lekar."),
  },
  {
    id: "polio",
    category: "travel",
    name: T("Полиомиелит", "Polio", "Dečja paraliza (polio)"),
    type: T("Инактивированная вакцина (IPV).", "Inactivated vaccine (IPV).", "Inaktivisana vakcina (IPV)."),
    who: T("Непривитым взрослым; перед поездкой в страны, где полиомиелит ещё встречается.", "Unvaccinated adults; before travel to countries where polio still occurs.", "Nevakcinisanim odraslima; pre putovanja u zemlje gde se polio još javlja."),
    course: T("Если не привит(а) — 3 дозы.", "If unvaccinated: 3 doses.", "Ako nisi vakcinisan/a — 3 doze."),
    booster: T("Одна доза перед поездкой в зону риска, если требуется.", "One dose before travel to a risk area, if required.", "Jedna doza pre putovanja u rizično područje, ako je potrebno."),
    contra: BASIC_CONTRA,
    missed: MISSED_GENERIC,
    donation: INACTIVATED_DONATION,
  },
  {
    id: "travel",
    category: "travel",
    name: T("Для поездок: жёлтая лихорадка, брюшной тиф, японский энцефалит, холера", "Travel: yellow fever, typhoid, Japanese encephalitis, cholera", "Putovanja: žuta groznica, trbušni tifus, japanski encefalitis, kolera"),
    type: T("Жёлтая лихорадка — живая; брюшной тиф — инактивированная или живая; японский энцефалит — инактивированная; холера — оральная.", "Yellow fever: live; typhoid: inactivated or live; Japanese encephalitis: inactivated; cholera: oral.", "Žuta groznica — živa; trbušni tifus — inaktivisana ili živa; japanski encefalitis — inaktivisana; kolera — oralna."),
    who: T("По стране назначения и характеру поездки. Жёлтую лихорадку делают в уполномоченных центрах с выдачей международного сертификата.", "Depending on destination and type of trip. Yellow fever is given at authorised centres, which issue an international certificate.", "Prema odredištu i vrsti putovanja. Žuta groznica se daje u ovlašćenim centrima uz međunarodni sertifikat."),
    course: T("Начинай за 4–6 недель до поездки: часть вакцин требует нескольких доз.", "Start 4–6 weeks before you go: some need several doses.", "Počni 4–6 nedelja pre puta: neke zahtevaju više doza."),
    special: T("Регистрацию препаратов в Сербии и наличие проверяй заранее (ALIMS, институт общественного здоровья).", "Check in advance whether the vaccines are registered and available in Serbia (ALIMS, public health institute).", "Unapred proveri registraciju i dostupnost u Srbiji (ALIMS, institut za javno zdravlje)."),
    contra: LIVE_CONTRA,
    missed: MISSED_GENERIC,
    donation: T("После живых (жёлтая лихорадка, живая тифозная) — 4 недели; после остальных — обычно без отвода. Поездка сама по себе может дать отвод (например, малярия).", "After live ones (yellow fever, live typhoid): 4 weeks; others usually none. The trip itself may lead to a deferral (e.g. malaria).", "Posle živih (žuta groznica, živa tifusna) — 4 nedelje; posle ostalih obično bez odbijanja. Samo putovanje može dovesti do odbijanja (npr. malarija)."),
  },
];

export const ADULT_CATEGORIES = [
  { id: "mandatory", label: T("Обязательная", "Mandatory", "Obavezna"), text: T("По программе иммунизации для всех определённого возраста.", "Under the immunisation programme for everyone of a given age.", "Po programu imunizacije za sve određenog uzrasta.") },
  { id: "risk", label: T("По медицинским показаниям", "For medical reasons", "Po medicinskim indikacijama"), text: T("Для групп риска: хронические болезни, иммунодефицит, беременность. Для части групп в Сербии обязательна.", "For risk groups: chronic illness, immune deficiency, pregnancy. Mandatory for some groups in Serbia.", "Za rizične grupe: hronične bolesti, imunodeficijencija, trudnoća. Za neke grupe u Srbiji obavezna.") },
  { id: "occupational", label: T("Профессиональная", "Occupational", "Profesionalna"), text: T("Медработники, ветеринары, лаборатории и другие профессии с риском.", "Healthcare, vets, laboratories and other jobs with risk.", "Zdravstveni radnici, veterinari, laboratorije i druga rizična zanimanja.") },
  { id: "epidemic", label: T("Эпидемиологическая", "Epidemiological", "Epidemiološka"), text: T("При вспышках и после контакта с больным.", "During outbreaks and after contact with a case.", "Tokom epidemija i posle kontakta sa obolelim.") },
  { id: "recommended", label: T("Рекомендуемая", "Recommended", "Preporučena"), text: T("Не обязательна, но советуется; часто платная — уточняй.", "Not mandatory but advised; often paid — check.", "Nije obavezna, ali se savetuje; često se plaća — proveri.") },
  { id: "travel", label: T("Для путешествий", "Travel", "Za putovanja"), text: T("По требованиям и рискам страны назначения.", "Depends on the destination's requirements and risks.", "Prema zahtevima i rizicima zemlje odredišta.") },
];

// General vaccination safety blocks shown above the cards.
export const vaccineSafety = [
  {
    id: "contra",
    title: T("Противопоказания", "Contraindications", "Kontraindikacije"),
    items: [
      T("Абсолютные (прививку этой вакциной не делают): тяжёлая аллергическая реакция (анафилаксия) на прошлую дозу или компонент; для живых вакцин — беременность и выраженный иммунодефицит.", "Absolute (this vaccine is not given): a severe allergic reaction (anaphylaxis) to a previous dose or ingredient; for live vaccines, pregnancy and significant immune deficiency.", "Apsolutne (ta vakcina se ne daje): teška alergijska reakcija (anafilaksa) na prethodnu dozu ili sastojak; za žive vakcine trudnoća i izražena imunodeficijencija."),
      T("Временные (прививку откладывают): температура, острое заболевание или обострение хронического.", "Temporary (vaccination is postponed): fever, acute illness or a flare-up of a chronic one.", "Privremene (vakcinacija se odlaže): temperatura, akutna bolest ili pogoršanje hronične."),
      T("Обычно не мешают: лёгкая простуда без температуры, приём антибиотиков, стабильные хронические болезни, аллергия не на компоненты вакцины, кормление грудью.", "Usually not a barrier: a mild cold without fever, antibiotics, stable chronic illness, allergies unrelated to the vaccine, breastfeeding.", "Obično nisu prepreka: blaga prehlada bez temperature, antibiotici, stabilne hronične bolesti, alergija koja nije na sastojke vakcine, dojenje."),
      T("Противопоказания устанавливает врач по национальному порядку.", "Contraindications are set by a doctor under the national procedure.", "Kontraindikacije utvrđuje lekar po nacionalnim pravilima."),
    ],
  },
  {
    id: "reactions",
    title: T("Реакции после прививки", "Reactions after vaccination", "Reakcije posle vakcinacije"),
    items: [
      T("Местные: боль, покраснение, припухлость в месте укола — обычно 1–3 дня.", "Local: pain, redness, swelling at the injection site, usually 1–3 days.", "Lokalne: bol, crvenilo, otok na mestu uboda — obično 1–3 dana."),
      T("Общие: температура, слабость, головная боль, ломота — обычно 1–2 дня; после живых вакцин бывают через 5–12 дней.", "General: fever, tiredness, headache, aches, usually 1–2 days; after live vaccines they can appear 5–12 days later.", "Opšte: temperatura, slabost, glavobolja, bolovi — obično 1–2 dana; posle živih vakcina mogu se javiti posle 5–12 dana."),
      T("Срочно звони 194 или 112: затруднённое дыхание, отёк лица или горла, судороги, спутанность или потеря сознания.", "Call 194 or 112 right away: difficulty breathing, swelling of the face or throat, seizures, confusion or loss of consciousness.", "Odmah pozovi 194 ili 112: otežano disanje, otok lica ili grla, konvulzije, smetenost ili gubitak svesti."),
    ],
  },
  {
    id: "effect",
    title: T("Эффективность и пропущенные дозы", "Effectiveness and missed doses", "Efikasnost i propuštene doze"),
    items: [
      T("Вакцина снижает риск заболевания, тяжёлого течения, осложнений и смерти. Защита не абсолютная, и у разных вакцин она разная.", "Vaccines lower the risk of illness, severe disease, complications and death. Protection is not absolute and varies by vaccine.", "Vakcina smanjuje rizik od bolesti, teškog toka, komplikacija i smrti. Zaštita nije apsolutna i razlikuje se po vakcinama."),
      T("Если доза пропущена, курс обычно не начинают заново: сделанные дозы засчитываются, недостающие доделывают.", "If a dose is missed, the course is usually not restarted: doses given count and the missing ones are completed.", "Ako je doza propuštena, serija se obično ne počinje ispočetka: primljene doze se računaju, a nedostajuće nadoknađuju."),
    ],
  },
];

export const adultNoRecordsText = T(
  "Если документов нет, врач решает: сделать анализ на антитела или провести догоняющую вакцинацию. Возьми на приём любые записи о прививках из своей страны, даже на другом языке; нужен ли перевод — зависит от учреждения.",
  "If you have no records, the doctor decides whether to test for antibodies or give catch-up doses. Bring any vaccination papers from your home country, even in another language; whether a translation is needed depends on the institution.",
  "Ako nemaš podatke, lekar odlučuje da li će uraditi test antitela ili nadoknadnu vakcinaciju. Ponesi sve papire o vakcinama iz svoje zemlje, i na drugom jeziku; da li je potreban prevod zavisi od ustanove.",
);
