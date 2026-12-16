// ─── DONATION CONTENT ────────────────────────────────────────────────────────
// Sources:
//  • Pravilnik o obimu pregleda i kriterijumima za izbor davaoca krvi ili
//    komponenti krvi, Sl. glasnik RS 89/2012 (rfzo.rs/download/pravilnici/mz/Pravilnik_davaoci_krvi.pdf)
//  • Institut za transfuziju krvi Srbije — itks.rs
//  • Practical guides for foreigners: russian.rs/guides/kak-stat-donorom-v-serbii
// Content needs a doctor's review before a public launch (see README).

export const RULES_SOURCE = {
  label: { ru: "Правилник о критериях отбора доноров, «Службени гласник РС» 89/2012", en: "Rulebook on blood donor selection criteria, Official Gazette of Serbia 89/2012", sr: "Pravilnik o kriterijumima za izbor davaoca krvi, „Sl. glasnik RS” 89/2012" },
  url: "https://www.rfzo.rs/download/pravilnici/mz/Pravilnik_davaoci_krvi.pdf",
};

export const donationIntro = {
  ru: "В Сербии кровь сдают бесплатно и добровольно. Одна донация — около 450 мл — помогает до трёх пациентов. Ниже собрано, что важно знать перед первым визитом.",
  en: "Blood donation in Serbia is voluntary and unpaid. One donation, about 450 ml, can help up to three patients. Here is what to know before your first visit.",
  sr: "Davanje krvi u Srbiji je dobrovoljno i neplaćeno. Jedno davanje, oko 450 ml, može da pomogne do tri pacijenta. Evo šta treba da znaš pre prve posete.",
};

// Basic eligibility (Pravilnik 2012, čl. 4)
export const eligibility = [
  { k: { ru: "Возраст", en: "Age", sr: "Godine" }, v: { ru: "18–65 лет", en: "18–65", sr: "18–65" } },
  { k: { ru: "Вес", en: "Weight", sr: "Težina" }, v: { ru: "от 50 кг", en: "50 kg or more", sr: "najmanje 50 kg" } },
  { k: { ru: "Гемоглобин", en: "Haemoglobin", sr: "Hemoglobin" }, v: { ru: "мужчины от 135 г/л, женщины от 125 г/л", en: "men 135 g/L+, women 125 g/L+", sr: "muškarci od 135 g/l, žene od 125 g/l" } },
  { k: { ru: "Давление", en: "Blood pressure", sr: "Pritisak" }, v: { ru: "от 100/60 до 180/100", en: "100/60 to 180/100", sr: "od 100/60 do 180/100" } },
  { k: { ru: "Пульс", en: "Pulse", sr: "Puls" }, v: { ru: "50–100 уд/мин", en: "50–100 bpm", sr: "50–100 otkucaja/min" } },
  { k: { ru: "Температура", en: "Temperature", sr: "Temperatura" }, v: { ru: "ниже 37 °C", en: "below 37 °C", sr: "ispod 37 °C" } },
  { k: { ru: "Интервал", en: "Interval", sr: "Razmak" }, v: { ru: "мужчины — 3 месяца, женщины — 4 месяца между сдачами цельной крови", en: "men 3 months, women 4 months between whole-blood donations", sr: "muškarci 3 meseca, žene 4 meseca između davanja cele krvi" } },
];

export const DONATION_INTERVAL_MONTHS = { male: 3, female: 4 };

// How to become a donor in Serbia — step by step
export const howToSteps = [
  {
    title: { ru: "Проверь базовые условия", en: "Check the basic criteria", sr: "Proveri osnovne uslove" },
    text: { ru: "18–65 лет, от 50 кг, хорошее самочувствие. Изучи перечень медотводов во вкладке «Медотводы»: некоторые пункты строже, чем ты можешь ожидать.", en: "Aged 18–65, 50 kg or more, feeling well. Read the deferral list below: Serbian rules are stricter than in many countries.", sr: "18–65 godina, najmanje 50 kg, dobro opšte stanje. Pogledaj listu odbijanja ispod." },
  },
  {
    title: { ru: "Выбери пункт", en: "Pick a place", sr: "Izaberi mesto" },
    text: { ru: "Стационарные центры: Институт за трансфузију крви Србије (Белград, Светог Саве 39), Завод за трансфузију крви Војводине (Нови-Сад), Завод в Нише. Кроме того, работают мобильные акции и пункт в ТЦ Ušće: смотри вкладку «Мобильные пункты» и карту.", en: "Permanent centres: the Blood Transfusion Institute of Serbia (Belgrade, Svetog Save 39), the Vojvodina Blood Transfusion Institute (Novi Sad) and the institute in Niš. There are also mobile drives and a point in Ušće mall: see Mobile points and the map.", sr: "Stalni centri: Institut za transfuziju krvi Srbije (Beograd, Svetog Save 39), Zavod za transfuziju krvi Vojvodine (Novi Sad), Zavod u Nišu. Tu su i mobilne akcije i punkt u TC Ušće — vidi „Mobilni punktovi” i mapu." },
  },
  {
    title: { ru: "Возьми документы", en: "Bring documents", sr: "Ponesi dokumenta" },
    text: { ru: "Документ с фото. Гражданам Сербии — лична карта с JMBG, иностранцам — паспорт и карта ВНЖ (боравак).", en: "Photo ID. Serbian citizens bring their ID card with JMBG; foreigners bring a passport and residence permit card.", sr: "Lični dokument sa slikom: lična karta sa JMBG, a stranci pasoš i dozvolu boravka." },
  },
  {
    title: { ru: "Приходи утром после лёгкого завтрака", en: "Come in the morning after a light breakfast", sr: "Dođi ujutru posle laganog doručka" },
    text: { ru: "Натощак сдавать нельзя. На месте заполнишь анкету, пройдёшь короткий осмотр у врача и анализ на гемоглобин из пальца.", en: "Never donate on an empty stomach. You'll fill in a questionnaire, see a doctor briefly and have a finger-prick haemoglobin test.", sr: "Ne dolazi našte. Popunićeš upitnik, proći kratak lekarski pregled i test hemoglobina iz prsta." },
  },
  {
    title: { ru: "Получи справку и книжку донора", en: "Get your certificate and donor card", sr: "Uzmi potvrdu i knjižicu davaoca" },
    text: { ru: "После сдачи попроси справку (potvrda) для работодателя. Группу крови и резус тебе сообщат — запиши их в журнал в приложении.", en: "Ask for a certificate (potvrda) for your employer. You'll learn your blood group and Rh factor: add them to your logbook in the app.", sr: "Zatraži potvrdu za poslodavca. Saznaćeš krvnu grupu i Rh faktor — upiši ih u dnevnik u aplikaciji." },
  },
];

// Before / after donation
export const beforeTips = [
  { ru: "Выспись. Накануне откажись от жирной, жареной и острой еды, молочного и яиц.", en: "Sleep well. The day before, skip fatty, fried and spicy food, dairy and eggs.", sr: "Naspavaj se. Dan ranije izbegavaj masnu, prženu i ljutu hranu, mlečne proizvode i jaja." },
  { ru: "Утром — лёгкий завтрак: сладкий чай, хлеб, каша на воде, фрукты. Натощак не приходи.", en: "In the morning have a light breakfast: sweet tea, bread, porridge made with water, fruit. Do not come on an empty stomach.", sr: "Ujutru lagan doručak: zaslađen čaj, hleb, kaša na vodi, voće. Ne dolazi našte." },
  { ru: "Выпей 3–4 стакана воды за 1–2 часа до сдачи.", en: "Drink 3–4 glasses of water 1–2 hours before.", sr: "Popij 3–4 čaše vode 1–2 sata pre davanja." },
  { ru: "Никакого алкоголя минимум за сутки (лучше за 48 часов).", en: "No alcohol for at least 24 hours (48 is better).", sr: "Bez alkohola najmanje 24 sata (bolje 48)." },
  { ru: "Аспирин и обезболивающие (NSAID) — не за 3–5 дней, особенно если сдаёшь тромбоциты. Про другие лекарства скажи врачу.", en: "No aspirin or NSAID painkillers for 3–5 days, especially before a platelet donation. Tell the doctor about any other medicines.", sr: "Bez aspirina i lekova protiv bolova (NSAIL) 3–5 dana, posebno pre davanja trombocita. O drugim lekovima reci lekaru." },
  { ru: "Не кури за час до сдачи. Надень одежду, у которой легко закатать рукав.", en: "Don't smoke for an hour before. Wear sleeves that roll up easily.", sr: "Ne puši sat vremena pre. Obuci odeću sa rukavima koji se lako zavrću." },
];

export const afterTips = [
  { ru: "Посиди 15–20 минут и перекуси: в пункте дают воду и бутерброд.", en: "Rest for 15–20 minutes and have a snack: water and a sandwich are provided.", sr: "Odmori 15–20 minuta i prezalogaj — dobićeš vodu i sendvič." },
  { ru: "Повязку не снимай 2 часа, руку не нагружай.", en: "Keep the bandage on for 2 hours and don't load the arm.", sr: "Zavoj skini posle 2 sata, ne opterećuj ruku." },
  { ru: "В течение дня пей на 1–1,5 л больше обычного.", en: "Drink 1–1.5 litres more than usual that day.", sr: "Tog dana popij 1–1,5 l tečnosti više nego inače." },
  { ru: "Не кури 2 часа, без алкоголя 8 часов, без спорта и тяжёлой работы до конца дня.", en: "No smoking for 2 hours, no alcohol for 8 hours, no sport or heavy work for the rest of the day.", sr: "Ne puši 2 sata, bez alkohola 8 sati, bez sporta i teškog rada do kraja dana." },
  { ru: "Если закружилась голова — сядь или ляг и подними ноги, скажи персоналу.", en: "If you feel dizzy, sit or lie down with your legs raised and tell the staff.", sr: "Ako ti se zavrti u glavi, sedi ili lezi sa podignutim nogama i reci osoblju." },
];

// ── Deferrals according to the Serbian rulebook ──
const d = (ru, en, sr) => ({ ru, en, sr });

export const permanentDeferrals = [
  d("ВИЧ, гепатит B и C, HTLV (в том числе носительство)", "HIV, hepatitis B or C, HTLV (including carriers)", "HIV, hepatitis B i C, HTLV (i nosilaštvo)"),
  d("Малярия, болезнь Шагаса, лейшманиоз, бабезиоз, хроническая лихорадка Ку, хронический токсоплазмоз", "Malaria, Chagas disease, leishmaniasis, babesiosis, chronic Q fever, chronic toxoplasmosis", "Malarija, Šagasova bolest, kala-azar, babezioza, hronična Q groznica, hronična toksoplazmoza"),
  d("Онкология (кроме полностью вылеченного рака in situ шейки матки и кожи)", "Cancer (except fully cured in-situ cervical or skin cancer)", "Maligne bolesti (osim izlečenog in situ karcinoma grlića materice i kože)"),
  d("Ишемическая болезнь сердца, инфаркт, стенокардия, операции на сердце, пороки клапанов, злокачественная гипертония", "Coronary heart disease, heart attack, angina, heart surgery, valve disease, malignant hypertension", "Koronarna bolest, infarkt, angina pektoris, operacija srca, bolesti zalistaka, maligna hipertenzija"),
  d("Бронхиальная астма, ХОБЛ, эмфизема", "Asthma, COPD, emphysema", "Astma, HOBP, emfizem"),
  d("Гипо- и гипертиреоз, инсулинозависимый диабет", "Hypo- or hyperthyroidism, insulin-dependent diabetes", "Hipo- i hipertireoza, insulin-zavisni dijabetes"),
  d("Псориаз, хроническая экзема, ревматоидный артрит, болезнь Крона, язвенный колит, рассеянный склероз, волчанка, саркоидоз", "Psoriasis, chronic eczema, rheumatoid arthritis, Crohn's disease, ulcerative colitis, multiple sclerosis, lupus, sarcoidosis", "Psorijaza, hronični ekcem, reumatoidni artritis, Kronova bolest, ulcerozni kolitis, multipla skleroza, lupus, sarkoidoza"),
  d("Эпилепсия, повторяющиеся обмороки, перенесённый инсульт", "Epilepsy, repeated fainting, past stroke", "Epilepsija, ponavljane sinkope, stanje posle moždanog udara"),
  d("Нарушения свёртываемости, повторные тромбозы", "Bleeding disorders, recurrent thrombosis", "Poremećaji koagulacije, ponavljane tromboze"),
  d("Хронические болезни печени, поджелудочной, почек с недостаточностью", "Chronic liver, pancreas or kidney disease with organ failure", "Hronične bolesti jetre, pankreasa ili bubrega sa insuficijencijom"),
  d("Пересадка органов, болезнь Крейтцфельдта–Якоба", "Organ transplant, Creutzfeldt–Jakob disease", "Transplantacija organa, Krojcfeld–Jakobova bolest"),
  d("Наркотическая и алкогольная зависимость, рискованное сексуальное поведение (выясняют по анкете)", "Drug or alcohol addiction, high-risk sexual behaviour (assessed via the questionnaire)", "Zavisnost od droga i alkohola, rizično seksualno ponašanje (procenjuje se upitnikom)"),
];

export const temporaryDeferrals = [
  { what: d("Простуда, насморк", "Cold, runny nose", "Prehlada, kijavica"), period: d("7 дней", "7 days", "7 dana") },
  { what: d("ОРВИ, кишечная инфекция", "Respiratory or gut infection", "Respiratorna ili crevna infekcija"), period: d("14 дней", "14 days", "14 dana") },
  { what: d("Грипп с температурой выше 38 °C", "Flu with fever above 38 °C", "Grip sa temperaturom iznad 38 °C"), period: d("21 день", "21 days", "21 dan") },
  { what: d("Пневмония", "Pneumonia", "Upala pluća"), period: d("3 месяца", "3 months", "3 meseca") },
  { what: d("Инфекционный мононуклеоз, гепатит A, болезнь Лайма", "Mononucleosis, hepatitis A, Lyme disease", "Mononukleoza, hepatitis A, lajmska bolest"), period: d("1 год", "1 year", "1 godina") },
  { what: d("Туберкулёз", "Tuberculosis", "Tuberkuloza"), period: d("2 года", "2 years", "2 godine") },
  { what: d("Низкий гемоглобин", "Low haemoglobin", "Nizak hemoglobin"), period: d("7 дней, затем повторная проверка", "7 days, then re-test", "7 dana, pa ponovna provera") },
  { what: d("Удаление зуба, лечение у стоматолога, амбулаторная мини-операция", "Tooth extraction, dental treatment, minor outpatient surgery", "Vađenje zuba, manji stomatološki zahvat, ambulantna operacija"), period: d("7 дней", "7 days", "7 dana") },
  { what: d("Татуировка, пирсинг, иглоукалывание", "Tattoo, piercing, acupuncture", "Tetovaža, pirsing, akupunktura"), period: d("6 месяцев", "6 months", "6 meseci") },
  { what: d("Большая операция, эндоскопия с биопсией, переливание крови", "Major surgery, endoscopy with biopsy, blood transfusion", "Veća operacija, endoskopija sa biopsijom, transfuzija"), period: d("6 месяцев", "6 months", "6 meseci") },
  { what: d("Укол чужой иглой, попадание чужой крови на слизистые", "Needlestick injury, someone's blood on mucous membranes", "Ubod tuđom iglom, kontakt tuđe krvi sa sluzokožom"), period: d("6 месяцев", "6 months", "6 meseci") },
  { what: d("Роды, прерывание беременности", "Childbirth, miscarriage or abortion", "Porođaj, pobačaj"), period: d("6 месяцев", "6 months", "6 meseci") },
  { what: d("Менструация", "Menstruation", "Menstruacija"), period: d("на время менструации", "while it lasts", "dok traje") },
  { what: d("Острая аллергия", "Acute allergy", "Akutna alergija"), period: d("15 дней", "15 days", "15 dana") },
  { what: d("Герпес простой / опоясывающий", "Cold sores / shingles", "Herpes simpleks / herpes zoster"), period: d("14 дней / 4 месяца", "14 days / 4 months", "14 dana / 4 meseca") },
  { what: d("Сильное алкогольное опьянение накануне", "Heavy drinking the day before", "Akutno pijanstvo"), period: d("1 день", "1 day", "1 dan") },
  { what: d("Живые вакцины: корь-краснуха-паротит, БЦЖ, жёлтая лихорадка, оральный полиомиелит, брюшной тиф", "Live vaccines: MMR, BCG, yellow fever, oral polio, typhoid", "Žive vakcine: MMR, BCG, žuta groznica, oralna polio, trbušni tifus"), period: d("4 недели", "4 weeks", "4 nedelje") },
  { what: d("Вакцина от бешенства", "Rabies vaccine", "Vakcina protiv besnila"), period: d("1 год", "1 year", "1 godina") },
  { what: d("Инактивированные вакцины: грипп, столбняк, гепатит A/B (плановые), COVID", "Inactivated vaccines: flu, tetanus, hepatitis A/B (routine), COVID", "Inaktivisane vakcine: grip, tetanus, hepatitis A/B (redovne), COVID"), period: d("без отвода, если хорошо себя чувствуешь", "no deferral if you feel well", "bez odbijanja ako se dobro osećaš") },
  { what: d("Половой контакт с носителем гепатита B / ВИЧ", "Sexual contact with a hepatitis B / HIV carrier", "Seksualni kontakt sa nosiocem hepatitisa B / HIV-a"), period: d("6 месяцев / 1 год после последнего контакта", "6 months / 1 year after last contact", "6 meseci / 1 godina od poslednjeg kontakta") },
];

export const deferralNote = {
  ru: "Окончательное решение принимает врач пункта после осмотра. Список дан по сербскому Правилнику 2012 года; если сомневаешься — позвони в пункт до визита.",
  en: "The final decision is made by the doctor at the donation point. The list follows the 2012 Serbian rulebook; if unsure, call the centre before you go.",
  sr: "Konačnu odluku donosi lekar na mestu davanja. Lista prati Pravilnik iz 2012; ako nisi siguran/na, pozovi centar pre dolaska.",
};

// ── Blood components and the collection process ──
export const components = [
  {
    key: "rbc",
    name: { ru: "Эритроциты", en: "Red cells", sr: "Eritrociti" },
    store: { ru: "до 42 дней при +2…+6 °C", en: "up to 42 days at 2–6 °C", sr: "do 42 dana na +2…+6 °C" },
    use: { ru: "Кровопотеря при травмах, родах и операциях, тяжёлая анемия.", en: "Blood loss from injuries, childbirth and surgery; severe anaemia.", sr: "Gubitak krvi kod povreda, porođaja i operacija; teška anemija." },
  },
  {
    key: "plasma",
    name: { ru: "Плазма", en: "Plasma", sr: "Plazma" },
    store: { ru: "замороженная — до 3 лет", en: "frozen, up to 3 years", sr: "zamrznuta — do 3 godine" },
    use: { ru: "Ожоги, нарушения свёртываемости, массивные кровотечения; из неё делают альбумин, иммуноглобулины и факторы свёртывания.", en: "Burns, clotting disorders, massive bleeding; also processed into albumin, immunoglobulins and clotting factors.", sr: "Opekotine, poremećaji koagulacije, masivna krvarenja; od nje se prave albumin, imunoglobulini i faktori koagulacije." },
  },
  {
    key: "plt",
    name: { ru: "Тромбоциты", en: "Platelets", sr: "Trombociti" },
    store: { ru: "всего 5–7 дней при +22 °C, на постоянном покачивании", en: "only 5–7 days at 22 °C, constantly agitated", sr: "samo 5–7 dana na +22 °C, uz stalno mešanje" },
    use: { ru: "Пациенты онкологии и гематологии во время химиотерапии, после пересадки костного мозга.", en: "Cancer and haematology patients during chemotherapy and after bone-marrow transplants.", sr: "Onkološki i hematološki pacijenti tokom hemioterapije i posle transplantacije koštane srži." },
  },
];

export const componentsIntro = {
  ru: "Цельную кровь почти никогда не переливают как есть. В лаборатории её центрифугируют и делят на компоненты: так одна донация помогает нескольким пациентам.",
  en: "Whole blood is rarely transfused as is. The lab spins it in a centrifuge and splits it into components, so one donation helps several patients.",
  sr: "Cela krv se retko transfuzuje takva kakva je. U laboratoriji se centrifugira i deli na komponente, pa jedno davanje pomaže više pacijenata.",
};

export const apheresis = {
  ru: "Аферез — отдельный вид донации: аппарат забирает только плазму или тромбоциты, а остальное возвращает тебе. Занимает 40–90 минут, делать можно чаще, чем сдавать цельную кровь. Обычно сначала нужно хотя бы раз сдать цельную кровь — уточняй в центре.",
  en: "Apheresis is a separate type of donation: a machine collects only plasma or platelets and returns the rest to you. It takes 40–90 minutes and can be done more often than whole-blood donation. You usually need one whole-blood donation first; ask the centre.",
  sr: "Afereza je poseban način davanja: aparat uzima samo plazmu ili trombocite, a ostatak ti vraća. Traje 40–90 minuta i može češće od davanja cele krvi. Obično je prvo potrebno bar jednom dati celu krv — proveri u centru.",
};

export const processSteps = [
  { t: { ru: "Регистрация", en: "Registration", sr: "Prijava" }, m: "5–10'", x: { ru: "Документ и анкета о здоровье на сербском (да/нет).", en: "ID and a yes/no health questionnaire in Serbian.", sr: "Dokument i upitnik o zdravlju (da/ne)." } },
  { t: { ru: "Проверка", en: "Check-up", sr: "Pregled" }, m: "10'", x: { ru: "Гемоглобин из пальца, давление, пульс, вес, короткий разговор с врачом.", en: "Finger-prick haemoglobin, blood pressure, pulse, weight, a short talk with a doctor.", sr: "Hemoglobin iz prsta, pritisak, puls, težina, kratak razgovor sa lekarom." } },
  { t: { ru: "Забор", en: "Donation", sr: "Davanje" }, m: "8–12'", x: { ru: "Одноразовая стерильная система, ~450 мл из вены на локтевом сгибе плюс пробирки для анализов.", en: "Single-use sterile kit, about 450 ml from an arm vein plus sample tubes for testing.", sr: "Sterilni pribor za jednokratnu upotrebu, oko 450 ml iz vene plus epruvete za testove." } },
  { t: { ru: "Отдых", en: "Rest", sr: "Odmor" }, m: "15–20'", x: { ru: "Вода и перекус, справка для работы.", en: "Water, a snack and a certificate for work.", sr: "Voda, užina i potvrda za posao." } },
  { t: { ru: "Лаборатория", en: "Lab", sr: "Laboratorija" }, m: "", x: { ru: "Кровь проверяют на группу и резус, ВИЧ, гепатиты B и C, сифилис, затем делят на компоненты.", en: "Blood is tested for group and Rh, HIV, hepatitis B and C and syphilis, then split into components.", sr: "Krv se testira na grupu i Rh, HIV, hepatitis B i C, sifilis, pa se deli na komponente." } },
];

export const recoveryNote = {
  ru: "Объём плазмы восстанавливается за 1–2 дня, эритроциты — за 4–8 недель. Поэтому между сдачами цельной крови в Сербии 3 месяца у мужчин и 4 у женщин.",
  en: "Plasma volume recovers in 1–2 days and red cells in 4–8 weeks. That's why Serbia requires 3 months (men) or 4 months (women) between whole-blood donations.",
  sr: "Zapremina plazme se obnovi za 1–2 dana, a eritrociti za 4–8 nedelja. Zato je u Srbiji razmak 3 meseca za muškarce i 4 za žene.",
};

// Blood group compatibility (red cells)
export const BLOOD_GROUPS = ["0+", "0−", "A+", "A−", "B+", "B−", "AB+", "AB−"];
export const RED_CELL_CAN_GIVE_TO = {
  "0−": ["0−", "0+", "A−", "A+", "B−", "B+", "AB−", "AB+"],
  "0+": ["0+", "A+", "B+", "AB+"],
  "A−": ["A−", "A+", "AB−", "AB+"],
  "A+": ["A+", "AB+"],
  "B−": ["B−", "B+", "AB−", "AB+"],
  "B+": ["B+", "AB+"],
  "AB−": ["AB−", "AB+"],
  "AB+": ["AB+"],
};

// Static fallback for ITKS mobile points (shown if the live feed is unavailable).
// Taken from itks.rs/aktuelno.html, December 2026.
export const ITKS_URL = "https://itks.rs/aktuelno.html";
export const fallbackMobilePoints = [
  {
    id: "misija-4-usce",
    title: { ru: "«Миссия 4%» — новый пункт в ТЦ Ušće", en: "“Mission 4%”: new donation point in Ušće mall", sr: "„Misija 4%” — novi punkt u TC Ušće" },
    when: { ru: "с 13 декабря 2026 · будни 13–19, выходные 11–18", en: "from 13 Dec 2026 · weekdays 13–19, weekends 11–18", sr: "od 13. decembra 2026 · radnim danima 13–19, vikendom 11–18" },
    place: { ru: "ТЦ Ušće, 2-й этаж, Нови-Београд", en: "Ušće Shopping Center, 2nd floor, New Belgrade", sr: "Ušće Shopping Center, 2. sprat, Novi Beograd" },
    city: "Beograd",
    url: "https://itks.rs/aktuelno.html#misija-4-usce",
  },
  {
    id: "crveno-bela-krv-decembar",
    title: { ru: "«Красно-белая кровь» на стадионе «Райко Митич»", en: "“Red-and-white blood” at Rajko Mitić Stadium", sr: "„Crveno-bela krv” na stadionu „Rajko Mitić”" },
    when: { ru: "14–15 декабря 2026 · 10–18", en: "14–15 Dec 2026 · 10–18", sr: "14–15. decembar 2026 · 10–18" },
    place: { ru: "Медиацентр стадиона, Белград", en: "Stadium media centre, Belgrade", sr: "Medija centar stadiona, Beograd" },
    city: "Beograd",
    url: "https://itks.rs/aktuelno.html#crveno-bela-krv-decembar",
  },
];
