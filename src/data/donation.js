// ─── DONATION CONTENT ────────────────────────────────────────────────────────
// Sources (see src/data/sources.js):
//  • Pravilnik o davaocima krvi, Sl. glasnik RS 6/2019, izmene 54/2026
//  • Red Cross of Serbia donor criteria, Institut za transfuziju krvi Srbije (itks.rs)
//  • WHO blood donor selection, American Red Cross, EDQM (medical background only)
// Revised after a doctor's review on 2026-12-17. Where the doctor asked to
// check an exact term against the rulebook, the text says "ask the centre"
// instead of giving a number.

import { SOURCES } from "./sources.js";

const d = (ru, en, sr) => ({ ru, en, sr });

export const RULES_SOURCE = SOURCES.pravilnikDonors;

// Source keys per section (rendered by SourceList).
export const DONATION_SOURCES = {
  how: ["pravilnikDonors", "redCrossCriteria", "arcPrepare", "arcIron"],
  deferrals: ["pravilnikDonors", "redCrossCriteria", "whoDonorSelection"],
  blood: ["edqm", "pravilnikDonors", "whoDonorSelection"],
};

export const donationIntro = {
  ru: "В Сербии кровь сдают бесплатно и добровольно. Одна донация — около 450 мл — помогает до трёх пациентов. Ниже собрано, что важно знать перед первым визитом.",
  en: "Blood donation in Serbia is voluntary and unpaid. One donation, about 450 ml, can help up to three patients. Here is what to know before your first visit.",
  sr: "Davanje krvi u Srbiji je dobrovoljno i neplaćeno. Jedno davanje, oko 450 ml, može da pomogne do tri pacijenta. Evo šta treba da znaš pre prve posete.",
};

// Basic eligibility (Pravilnik o davaocima krvi 6/2019, 54/2026)
export const eligibility = [
  { k: d("Возраст", "Age", "Godine"), v: d("обычно 18–65 лет", "usually 18–65", "obično 18–65") },
  { k: d("Вес", "Weight", "Težina"), v: d("от 50 кг", "50 kg or more", "najmanje 50 kg") },
  { k: d("Гемоглобин", "Haemoglobin", "Hemoglobin"), v: d("мужчины — более 135 г/л, женщины — более 125 г/л", "men above 135 g/L, women above 125 g/L", "muškarci iznad 135 g/l, žene iznad 125 g/l") },
  { k: d("Давление", "Blood pressure", "Pritisak"), v: d("оценивает врач при осмотре", "checked by the doctor", "procenjuje lekar na pregledu") },
  { k: d("Пульс", "Pulse", "Puls"), v: d("50–100 уд/мин, ритм ровный", "50–100 bpm, regular", "50–100 otkucaja/min, pravilan ritam") },
  { k: d("Температура", "Temperature", "Temperatura"), v: d("ниже 37 °C", "below 37 °C", "ispod 37 °C") },
  { k: d("Осмотр", "Examination", "Pregled"), v: d("врач осматривает перед каждой донацией", "a doctor examines you before every donation", "lekar pregleda pre svakog davanja") },
  { k: d("Интервал", "Interval", "Razmak"), v: d("цельная кровь: мужчины — 12 недель (84 дня), женщины — 16 недель (112 дней)", "whole blood: men 12 weeks (84 days), women 16 weeks (112 days)", "cela krv: muškarci 12 nedelja (84 dana), žene 16 nedelja (112 dana)") },
];

export const eligibilityNote = d(
  "Возраст, вес и анализы не гарантируют допуска: решение принимает врач после осмотра и анкеты.",
  "Meeting these numbers doesn't guarantee you'll be accepted: the doctor decides after the examination and questionnaire.",
  "Ispunjeni uslovi ne garantuju prihvatanje: odluku donosi lekar posle pregleda i upitnika.",
);

// Whole-blood interval in days (men 12 weeks, women 16 weeks).
export const DONATION_INTERVAL_DAYS = { male: 84, female: 112 };

// How to become a donor in Serbia — step by step
export const howToSteps = [
  {
    title: d("Проверь базовые условия", "Check the basic criteria", "Proveri osnovne uslove"),
    text: d(
      "Обычно 18–65 лет, от 50 кг, хорошее самочувствие. Посмотри вкладку «Медотводы»: по многим состояниям решение принимают индивидуально, по некоторым отвод постоянный.",
      "Usually aged 18–65, 50 kg or more, feeling well. Read the Deferrals tab: many conditions are assessed case by case, some mean a permanent deferral.",
      "Obično 18–65 godina, najmanje 50 kg, dobro opšte stanje. Pogledaj karticu „Odbijanja”: mnoga stanja se procenjuju pojedinačno, neka znače trajno odbijanje.",
    ),
  },
  {
    title: d("Выбери пункт", "Pick a place", "Izaberi mesto"),
    text: d(
      "Стационарные центры: Институт за трансфузију крви Србије (Белград, Светог Саве 39), Завод за трансфузију крви Војводине (Нови-Сад), Завод в Нише. Кроме того, работают мобильные акции и пункт в ТЦ Ušće: смотри вкладку «Мобильные пункты» и карту.",
      "Permanent centres: the Blood Transfusion Institute of Serbia (Belgrade, Svetog Save 39), the Vojvodina Blood Transfusion Institute (Novi Sad) and the institute in Niš. There are also mobile drives and a point in Ušće mall: see Mobile points and the map.",
      "Stalni centri: Institut za transfuziju krvi Srbije (Beograd, Svetog Save 39), Zavod za transfuziju krvi Vojvodine (Novi Sad), Zavod u Nišu. Tu su i mobilne akcije i punkt u TC Ušće — vidi „Mobilni punktovi” i mapu.",
    ),
  },
  {
    title: d("Возьми документы", "Bring documents", "Ponesi dokumenta"),
    text: d(
      "Документ с фото. Гражданам Сербии — лична карта с JMBG. Иностранцам — паспорт и документ о проживании; какие именно документы и какой срок проживания нужны, уточняй в конкретном центре.",
      "Photo ID. Serbian citizens bring their ID card with JMBG. Foreigners bring a passport and proof of residence; ask the specific centre which documents and length of stay it requires.",
      "Lični dokument sa slikom: lična karta sa JMBG. Stranci — pasoš i dokument o boravku; koja dokumenta i koliko dug boravak su potrebni, proveri u konkretnom centru.",
    ),
  },
  {
    title: d("Приходи после лёгкой еды", "Come after a light meal", "Dođi posle lakog obroka"),
    text: d(
      "Натощак не приходи. На месте заполнишь анкету, пройдёшь осмотр у врача и анализ на гемоглобин из пальца.",
      "Don't come on an empty stomach. You'll fill in a questionnaire, see a doctor and have a finger-prick haemoglobin test.",
      "Ne dolazi našte. Popunićeš upitnik, proći lekarski pregled i test hemoglobina iz prsta.",
    ),
  },
  {
    title: d("Получи справку и книжку донора", "Get your certificate and donor card", "Uzmi potvrdu i knjižicu davaoca"),
    text: d(
      "После сдачи попроси справку (potvrda) для работодателя. Группу крови и резус тебе сообщат — запиши их в журнал в приложении.",
      "Ask for a certificate (potvrda) for your employer. You'll learn your blood group and Rh factor: add them to your logbook in the app.",
      "Zatraži potvrdu za poslodavca. Saznaćeš krvnu grupu i Rh faktor — upiši ih u dnevnik u aplikaciji.",
    ),
  },
];

// Before / after donation
export const beforeTips = [
  d("Выспись накануне.", "Get a good night's sleep.", "Naspavaj se."),
  d("Не приходи натощак: за 2–3 часа поешь что-нибудь лёгкое и нежирное (каша, хлеб, фрукты, сладкий чай).", "Don't come on an empty stomach: 2–3 hours before, have something light and low in fat (porridge, bread, fruit, sweet tea).", "Ne dolazi našte: 2–3 sata pre pojedi nešto lagano i nemasno (kaša, hleb, voće, zaslađen čaj)."),
  d("Перед донацией выпей около 500 мл воды, если врач не ограничивал тебе жидкость.", "Drink about 500 ml of water before donating, unless a doctor has told you to limit fluids.", "Pre davanja popij oko 500 ml vode, osim ako ti je lekar ograničio unos tečnosti."),
  d("Не пей алкоголь накануне.", "No alcohol the day before.", "Bez alkohola dan ranije."),
  d("Не отменяй назначенные лекарства сам. Скажи врачу пункта обо всех препаратах, которые принимаешь, включая аспирин и обезболивающие: он решит, можно ли сдавать сегодня и какой компонент.", "Don't stop any prescribed medicine on your own. Tell the centre's doctor about everything you take, including aspirin and painkillers: they will decide whether you can donate today and which component.", "Ne prekidaj sam/a propisanu terapiju. Reci lekaru o svim lekovima koje uzimaš, uključujući aspirin i lekove protiv bolova: on će odlučiti da li možeš danas i koju komponentu."),
  d("Не кури за час до сдачи. Надень одежду, у которой легко закатать рукав.", "Don't smoke for an hour before. Wear sleeves that roll up easily.", "Ne puši sat vremena pre. Obuci odeću sa rukavima koji se lako zavrću."),
];

export const afterTips = [
  d("Посиди 15–20 минут и перекуси: в пункте дают воду и перекус.", "Rest for 15–20 minutes and have a snack: water and a snack are provided.", "Odmori 15–20 minuta i prezalogaj — dobićeš vodu i užinu."),
  d("Повязку не снимай пару часов, руку в этот день не нагружай.", "Keep the bandage on for a couple of hours and don't strain the arm that day.", "Zavoj ne skidaj par sati i taj dan ne opterećuj ruku."),
  d("В ближайшие 24–48 часов пей больше обычного.", "Drink more than usual over the next 24–48 hours.", "U narednih 24–48 sati pij više tečnosti nego inače."),
  d("Не кури 2 часа, без алкоголя до конца дня, без спорта и тяжёлой работы до конца дня.", "No smoking for 2 hours; no alcohol, sport or heavy work for the rest of the day.", "Ne puši 2 sata; bez alkohola, sporta i teškog rada do kraja dana."),
  d("Если в ближайшие дни после донации заболел(а) (температура, понос, другие признаки инфекции) или вспомнил(а) о риске, о котором не сказал(а), — сообщи в центр. Это важно для безопасности пациента, которому перельют кровь.", "If you fall ill in the days after donating (fever, diarrhoea, other signs of infection) or remember a risk you didn't mention, tell the centre. It matters for the safety of the patient who gets your blood.", "Ako se u danima posle davanja razboliš (temperatura, proliv, drugi znaci infekcije) ili se setiš rizika koji nisi naveo/la, javi centru. To je važno za bezbednost pacijenta koji prima krv."),
];

// What to do if something goes wrong after donating.
export const adverseReactions = [
  { what: d("Кружится голова, слабость, тошнота", "Dizziness, weakness, nausea", "Vrtoglavica, slabost, mučnina"), action: d("Сразу ляг и подними ноги, скажи персоналу.", "Lie down straight away with your legs raised and tell the staff.", "Odmah lezi i podigni noge, reci osoblju.") },
  { what: d("Синяк (гематома) на месте укола", "Bruise (haematoma) at the needle site", "Modrica (hematom) na mestu uboda"), action: d("Приложи холод через ткань, не на голую кожу.", "Apply something cold through a cloth, not directly on the skin.", "Stavi nešto hladno preko tkanine, ne direktno na kožu.") },
  { what: d("Снова пошла кровь из места укола", "The puncture site bleeds again", "Mesto uboda ponovo krvari"), action: d("Прижми место пальцами и подними руку, держи несколько минут.", "Press on the spot and raise your arm; hold for several minutes.", "Pritisni mesto i podigni ruku nekoliko minuta.") },
  { what: d("Боль, отёк или онемение руки нарастают", "Pain, swelling or numbness in the arm gets worse", "Bol, otok ili utrnulost ruke se pojačavaju"), action: d("Обратись к врачу и сообщи в центр.", "See a doctor and tell the centre.", "Javi se lekaru i obavesti centar.") },
  { what: d("Повторный обморок, боль в груди, одышка", "Fainting again, chest pain, shortness of breath", "Ponovljena nesvestica, bol u grudima, otežano disanje"), action: d("Вызывай скорую: 194 или 112.", "Call an ambulance: 194 or 112.", "Pozovi hitnu pomoć: 194 ili 112."), urgent: true },
];

export const ironNote = d(
  "С каждой донацией цельной крови организм теряет около 200–250 мг железа. Нормальный гемоглобин не исключает, что запасы железа снижены. Если сдаёшь регулярно или чувствуешь усталость, одышку, ломкость ногтей — обсуди с врачом анализ на ферритин. Препараты железа начинай только после консультации.",
  "Each whole-blood donation removes about 200–250 mg of iron. Normal haemoglobin doesn't rule out low iron stores. If you donate regularly or feel tired, short of breath or have brittle nails, ask a doctor about a ferritin test. Only start iron supplements after talking to a doctor.",
  "Svako davanje cele krvi odnosi oko 200–250 mg gvožđa. Normalan hemoglobin ne isključuje smanjene rezerve gvožđa. Ako redovno daješ krv ili osećaš umor, nedostatak daha ili lomljive nokte, razgovaraj sa lekarom o analizi feritina. Preparate gvožđa uzimaj tek posle konsultacije.",
);

// ── Deferrals ──
// Permanent: conditions that exclude donation for good.
export const permanentDeferrals = [
  d("ВИЧ, гепатит B и C, HTLV (в том числе носительство)", "HIV, hepatitis B or C, HTLV (including carriers)", "HIV, hepatitis B i C, HTLV (i nosilaštvo)"),
  d("Болезнь Шагаса, лейшманиоз (кала-азар), бабезиоз, хроническая лихорадка Ку", "Chagas disease, leishmaniasis (kala-azar), babesiosis, chronic Q fever", "Šagasova bolest, kala-azar, babezioza, hronična Q groznica"),
  d("Онкологические заболевания (кроме полностью излеченного рака in situ — решает врач)", "Cancer (fully cured in-situ cancer is assessed by the doctor)", "Maligne bolesti (izlečeni in situ karcinom procenjuje lekar)"),
  d("Ишемическая болезнь сердца, инфаркт, стенокардия, операции на сердце, пороки клапанов, злокачественная гипертония", "Coronary heart disease, heart attack, angina, heart surgery, valve disease, malignant hypertension", "Koronarna bolest, infarkt, angina pektoris, operacija srca, bolesti zalistaka, maligna hipertenzija"),
  d("Инсулинозависимый диабет", "Insulin-dependent diabetes", "Insulin-zavisni dijabetes"),
  d("Перенесённый инсульт", "Past stroke", "Stanje posle moždanog udara"),
  d("Нарушения свёртываемости крови", "Bleeding disorders", "Poremećaji koagulacije"),
  d("Тяжёлые хронические болезни печени, почек, поджелудочной железы", "Serious chronic liver, kidney or pancreas disease", "Teške hronične bolesti jetre, bubrega ili pankreasa"),
  d("Пересадка органов или роговицы, твёрдой мозговой оболочки; болезнь Крейтцфельдта–Якоба", "Organ, cornea or dura mater transplant; Creutzfeldt–Jakob disease", "Transplantacija organa, rožnjače ili tvrde moždanice; Krojcfeld–Jakobova bolest"),
  d("Наркотическая и алкогольная зависимость, внутривенное употребление наркотиков, рискованное сексуальное поведение (выясняют по анкете)", "Drug or alcohol addiction, injecting drug use, high-risk sexual behaviour (assessed via the questionnaire)", "Zavisnost od droga i alkohola, intravenska upotreba droga, rizično seksualno ponašanje (procenjuje se upitnikom)"),
];

// Conditions the doctor assesses case by case (not an automatic lifelong deferral).
export const individualDeferrals = [
  { what: d("Бронхиальная астма, ХОБЛ", "Asthma, COPD", "Astma, HOBP"), text: d("Врач учитывает тяжесть, симптомы и лечение. При лёгком течении без симптомов и без поддерживающих ингаляторов в течение примерно 6 месяцев донация может быть возможна. Не отменяй лечение ради донации.", "The doctor considers severity, symptoms and treatment. With mild disease, no symptoms and no maintenance inhalers for about 6 months, donation may be possible. Never stop treatment in order to donate.", "Lekar procenjuje težinu, simptome i lečenje. Kod blagog oblika, bez simptoma i bez inhalatora za održavanje oko 6 meseci, davanje može biti moguće. Ne prekidaj terapiju zbog davanja.") },
  { what: d("Гипотиреоз, тиреоидит Хашимото", "Hypothyroidism, Hashimoto's thyroiditis", "Hipotireoza, Hašimoto tireoiditis"), text: d("Стабильный, компенсированный гипотиреоз оценивают по причине, анализам и лечению — часто это не препятствие.", "Stable, well-controlled hypothyroidism is assessed by cause, test results and treatment; often it is not a barrier.", "Stabilna, kompenzovana hipotireoza procenjuje se po uzroku, nalazima i terapiji — često nije prepreka.") },
  { what: d("Гипертиреоз", "Hyperthyroidism", "Hipertireoza"), text: d("Разные ситуации: болезнь Грейвса, активный или временный тиреотоксикоз, период обследования, состояние после лечения. Пока болезнь активна или идёт обследование — донация откладывается.", "Different situations: Graves' disease, active or transient thyrotoxicosis, ongoing tests, after treatment. While it is active or being investigated, donation is postponed.", "Različite situacije: Grejvsova bolest, aktivna ili prolazna tireotoksikoza, ispitivanje, stanje posle lečenja. Dok je bolest aktivna ili traje ispitivanje, davanje se odlaže.") },
  { what: d("Псориаз, экзема, аутоиммунные болезни", "Psoriasis, eczema, autoimmune diseases", "Psorijaza, ekcem, autoimune bolesti"), text: d("Важны диагноз, активность, поражение органов, кожа в месте укола и лечение (особенно препараты, подавляющие иммунитет). Ограниченный кожный процесс вне места прокола может не мешать.", "What matters: the diagnosis, activity, organ involvement, the skin at the puncture site and treatment (especially immunosuppressants). Limited skin disease away from the puncture site may not be a barrier.", "Važni su dijagnoza, aktivnost, zahvaćenost organa, koža na mestu uboda i terapija (posebno imunosupresivi). Ograničene promene van mesta uboda možda nisu prepreka.") },
  { what: d("Эпилепсия, судороги", "Epilepsy, seizures", "Epilepsija, napadi"), text: d("Детские фебрильные судороги (при температуре) — не эпилепсия. При эпилепсии врач учитывает диагноз, сколько лет нет приступов и принимаешь ли противосудорожные препараты.", "Childhood febrile seizures are not epilepsy. With epilepsy the doctor considers the diagnosis, how long you've been seizure-free and whether you take anti-seizure medicine.", "Febrilni napadi u detinjstvu nisu epilepsija. Kod epilepsije lekar procenjuje dijagnozu, koliko dugo nema napada i da li uzimaš antiepileptike.") },
  { what: d("Малярия или поездка в регион с малярией", "Malaria, or travel to a malaria area", "Malarija ili boravak u području sa malarijom"), text: d("Срок зависит от того, болел(а) ли ты, в каком регионе и сколько был(а), были ли симптомы и специальные анализы. Отсчёт — от возвращения или выздоровления.", "The term depends on whether you had malaria, which region and how long you stayed, any symptoms and specific tests. It counts from your return or recovery.", "Rok zavisi od toga da li si bolovao/la, u kom regionu i koliko dugo si boravio/la, simptoma i posebnih testova. Računa se od povratka ili ozdravljenja.") },
  { what: d("Анафилаксия в прошлом", "Past anaphylaxis", "Anafilaksa u prošlosti"), text: d("Обязательно скажи врачу: решение зависит от причины и давности реакции.", "Always tell the doctor: the decision depends on the cause and how long ago it was.", "Obavezno reci lekaru: odluka zavisi od uzroka i kada se desila.") },
  { what: d("Повторяющиеся обмороки", "Repeated fainting", "Ponavljane nesvestice"), text: d("Врач выясняет причину; при частых обмороках донация обычно не рекомендуется.", "The doctor looks for the cause; frequent fainting usually rules donation out.", "Lekar traži uzrok; kod čestih nesvestica davanje se obično ne preporučuje.") },
];

// Temporary deferrals: `from` names the event the countdown starts from.
export const temporaryDeferrals = [
  { what: d("Лёгкая инфекция: простуда, ОРВИ", "Mild infection: cold, respiratory infection", "Blaga infekcija: prehlada, respiratorna infekcija"), period: d("обычно 14 дней", "usually 14 days", "obično 14 dana"), from: d("после полного выздоровления", "after full recovery", "posle potpunog ozdravljenja") },
  { what: d("Только насморк без температуры", "Runny nose only, no fever", "Samo kijavica, bez temperature"), period: d("решает врач", "doctor decides", "odlučuje lekar"), from: d("в день донации", "on the day", "na dan davanja") },
  { what: d("Кишечная инфекция", "Gut infection", "Crevna infekcija"), period: d("14 дней", "14 days", "14 dana"), from: d("после выздоровления", "after recovery", "posle ozdravljenja") },
  { what: d("Грипп с температурой выше 38 °C", "Flu with fever above 38 °C", "Grip sa temperaturom iznad 38 °C"), period: d("уточни в центре", "ask the centre", "proveri u centru"), from: d("после выздоровления", "after recovery", "posle ozdravljenja") },
  { what: d("Пневмония", "Pneumonia", "Upala pluća"), period: d("уточни в центре", "ask the centre", "proveri u centru"), from: d("после выздоровления", "after recovery", "posle ozdravljenja") },
  { what: d("Инфекционный мононуклеоз, гепатит A, болезнь Лайма, туберкулёз", "Mononucleosis, hepatitis A, Lyme disease, tuberculosis", "Mononukleoza, hepatitis A, lajmska bolest, tuberkuloza"), period: d("месяцы или годы, уточни в центре", "months or years, ask the centre", "meseci ili godine, proveri u centru"), from: d("после излечения", "after cure", "posle izlečenja") },
  { what: d("Низкий гемоглобин", "Low haemoglobin", "Nizak hemoglobin"), period: d("до нормализации", "until it's normal", "do normalizacije"), from: d("и выяснения причины; фиксированного срока нет", "and the cause is found; no fixed term", "i utvrđivanja uzroka; nema fiksnog roka") },
  { what: d("Удаление зуба, лечение у стоматолога, мелкая амбулаторная операция", "Tooth extraction, dental treatment, minor outpatient surgery", "Vađenje zuba, stomatološki zahvat, manja ambulantna operacija"), period: d("обычно 7 дней", "usually 7 days", "obično 7 dana"), from: d("после процедуры", "after the procedure", "posle zahvata") },
  { what: d("Татуировка, пирсинг, иглоукалывание", "Tattoo, piercing, acupuncture", "Tetovaža, pirsing, akupunktura"), period: d("обычно 6 месяцев", "usually 6 months", "obično 6 meseci"), from: d("после процедуры", "after the procedure", "posle zahvata") },
  { what: d("Большая операция, эндоскопия, переливание крови", "Major surgery, endoscopy, blood transfusion", "Veća operacija, endoskopija, transfuzija"), period: d("обычно 6 месяцев", "usually 6 months", "obično 6 meseci"), from: d("после процедуры", "after the procedure", "posle zahvata") },
  { what: d("Укол чужой иглой, чужая кровь на слизистых", "Needlestick injury, someone's blood on mucous membranes", "Ubod tuđom iglom, tuđa krv na sluzokoži"), period: d("обычно 6 месяцев", "usually 6 months", "obično 6 meseci"), from: d("после контакта", "after the exposure", "posle kontakta") },
  { what: d("Половой контакт с человеком с гепатитом B, C или ВИЧ", "Sexual contact with someone with hepatitis B, C or HIV", "Seksualni kontakt sa osobom sa hepatitisom B, C ili HIV-om"), period: d("уточни в центре", "ask the centre", "proveri u centru"), from: d("после последнего контакта", "after the last contact", "posle poslednjeg kontakta") },
  { what: d("Менструация", "Menstruation", "Menstruacija"), period: d("решает врач", "doctor decides", "odlučuje lekar"), from: d("обычно — на время менструации", "usually while it lasts", "obično dok traje") },
  { what: d("Беременность", "Pregnancy", "Trudnoća"), period: d("вся беременность", "the whole pregnancy", "cela trudnoća"), from: d("и период после неё", "and a period after it", "i period posle nje") },
  { what: d("Роды", "Childbirth", "Porođaj"), period: d("обычно 6 месяцев", "usually 6 months", "obično 6 meseci"), from: d("после родов", "after the birth", "posle porođaja") },
  { what: d("Выкидыш, прерывание беременности", "Miscarriage, abortion", "Spontani pobačaj, prekid trudnoće"), period: d("уточни в центре", "ask the centre", "proveri u centru"), from: d("от даты события", "from the date", "od datuma") },
  { what: d("Кормление грудью", "Breastfeeding", "Dojenje"), period: d("уточни в центре", "ask the centre", "proveri u centru"), from: d("на время лактации", "while breastfeeding", "tokom dojenja") },
  { what: d("Обострение аллергии, приём лекарств от неё", "Allergy flare-up or taking allergy medicine", "Pogoršanje alergije ili uzimanje lekova za nju"), period: d("до окончания", "until it's over", "do završetka"), from: d("симптомов и лечения", "symptoms and treatment", "simptoma i terapije") },
  { what: d("Сезонная аллергия вне обострения, без лечения", "Seasonal allergy without symptoms or treatment", "Sezonska alergija bez simptoma i terapije"), period: d("обычно не мешает", "usually fine", "obično nije prepreka"), from: d("скажи врачу", "tell the doctor", "reci lekaru") },
  { what: d("Сильное алкогольное опьянение", "Heavy drinking", "Akutno pijanstvo"), period: d("минимум сутки", "at least 1 day", "najmanje 1 dan"), from: d("после последнего приёма алкоголя", "after the last drink", "posle poslednjeg pića") },
  { what: d("Герпес на губах / опоясывающий лишай", "Cold sores / shingles", "Herpes simpleks / herpes zoster"), period: d("уточни в центре", "ask the centre", "proveri u centru"), from: d("после заживления", "after healing", "posle zarastanja") },
];

// Donation after vaccination — by vaccine type.
export const vaccineDeferrals = [
  { what: d("Живые вакцины: корь-краснуха-паротит, ветряная оспа, жёлтая лихорадка, БЦЖ, живая брюшнотифозная", "Live vaccines: MMR, chickenpox, yellow fever, BCG, live typhoid", "Žive vakcine: MMR, varičela, žuta groznica, BCG, živa tifusna"), period: d("4 недели", "4 weeks", "4 nedelje"), from: d("от даты прививки", "from the vaccination date", "od datuma vakcinacije") },
  { what: d("Инактивированные, рекомбинантные вакцины и анатоксины (грипп, столбняк-дифтерия, COVID-19, ВПЧ, гепатит A)", "Inactivated and recombinant vaccines and toxoids (flu, tetanus-diphtheria, COVID-19, HPV, hepatitis A)", "Inaktivisane i rekombinantne vakcine i anatoksini (grip, tetanus-difterija, COVID-19, HPV, hepatitis A)"), period: d("обычно без отвода", "usually no deferral", "obično bez odbijanja"), from: d("если хорошо себя чувствуешь; скажи врачу о прививке", "if you feel well; tell the doctor", "ako se dobro osećaš; reci lekaru") },
  { what: d("Гепатит B (плановая прививка)", "Hepatitis B (routine vaccination)", "Hepatitis B (redovna vakcinacija)"), period: d("до 4 недель, уточни в центре", "up to 4 weeks, ask the centre", "do 4 nedelje, proveri u centru"), from: d("от даты прививки: возможен временный положительный HBsAg", "from the vaccination date: HBsAg may test positive for a while", "od datuma vakcinacije: HBsAg može biti privremeno pozitivan") },
  { what: d("Прививка после контакта: укус животного (бешенство), контакт с кровью (гепатит B), введение иммуноглобулина", "Vaccination after an exposure: animal bite (rabies), blood contact (hepatitis B), immunoglobulin", "Vakcinacija posle izlaganja: ujed životinje (besnilo), kontakt sa krvlju (hepatitis B), imunoglobulin"), period: d("решает врач, часто до 12 месяцев", "doctor decides, often up to 12 months", "odlučuje lekar, često do 12 meseci"), from: d("с учётом обстоятельств контакта", "depending on the exposure", "zavisno od okolnosti izlaganja") },
];

export const deferralNote = d(
  "Окончательное решение принимает врач пункта после осмотра и анкеты. Сроки считаются от указанного события. Если сомневаешься — позвони в центр до визита.",
  "The final decision is made by the doctor at the donation point after the examination and questionnaire. Terms count from the event shown. If unsure, call the centre before you go.",
  "Konačnu odluku donosi lekar posle pregleda i upitnika. Rokovi se računaju od navedenog događaja. Ako nisi siguran/na, pozovi centar pre dolaska.",
);

// ── Blood components and the collection process ──
export const components = [
  {
    key: "rbc",
    name: d("Эритроциты", "Red cells", "Eritrociti"),
    store: d("при +2…+6 °C, до 42 дней (зависит от раствора)", "at +2…+6 °C, up to 42 days (depends on the solution)", "na +2…+6 °C, do 42 dana (zavisi od rastvora)"),
    use: d("Кровопотеря при травмах, родах и операциях, тяжёлая анемия.", "Blood loss from injuries, childbirth and surgery; severe anaemia.", "Gubitak krvi kod povreda, porođaja i operacija; teška anemija."),
  },
  {
    key: "plasma",
    name: d("Плазма", "Plasma", "Plazma"),
    store: d("в замороженном виде; срок зависит от технологии и температуры", "frozen; shelf life depends on the method and temperature", "zamrznuta; rok zavisi od tehnologije i temperature"),
    use: d("По показаниям: определённые нарушения свёртываемости и массивная кровопотеря. Это не средство «просто восполнить жидкость». Из плазмы также делают препараты: альбумин, иммуноглобулины, факторы свёртывания.", "When indicated: certain clotting disorders and massive bleeding. It is not used just to replace fluid volume. Plasma is also processed into albumin, immunoglobulins and clotting factors.", "Po indikacijama: određeni poremećaji koagulacije i masivno krvarenje. Ne koristi se samo za nadoknadu tečnosti. Od plazme se prave i albumin, imunoglobulini i faktori koagulacije."),
  },
  {
    key: "plt",
    name: d("Тромбоциты", "Platelets", "Trombociti"),
    store: d("при +20…+24 °C на постоянном покачивании, обычно 5–7 дней", "at +20…+24 °C with constant agitation, usually 5–7 days", "na +20…+24 °C uz stalno mešanje, obično 5–7 dana"),
    use: d("Пациенты онкологии и гематологии во время химиотерапии, после пересадки костного мозга, некоторые кровотечения.", "Cancer and haematology patients during chemotherapy and after bone-marrow transplants; some types of bleeding.", "Onkološki i hematološki pacijenti tokom hemioterapije i posle transplantacije koštane srži; neka krvarenja."),
  },
];

export const componentsIntro = d(
  "Цельную кровь почти никогда не переливают как есть. В лаборатории её центрифугируют и делят на компоненты: так одна донация помогает нескольким пациентам.",
  "Whole blood is rarely transfused as is. The lab spins it in a centrifuge and splits it into components, so one donation helps several patients.",
  "Cela krv se retko transfuzuje takva kakva je. U laboratoriji se centrifugira i deli na komponente, pa jedno davanje pomaže više pacijenata.",
);

export const apheresisIntro = d(
  "При аферезе аппарат забирает только нужный компонент, а остальное возвращает тебе. Для каждого вида свои требования, интервалы и возможные реакции — их называет центр. Обычно сначала нужно сдать цельную кровь.",
  "In apheresis a machine collects only the component needed and returns the rest to you. Each type has its own criteria, intervals and possible reactions, which the centre will explain. You usually need to give whole blood first.",
  "Kod afereze aparat uzima samo potrebnu komponentu, a ostatak ti vraća. Svaka vrsta ima svoje uslove, razmake i moguće reakcije — objasniće ih centar. Obično je prvo potrebno dati celu krv.",
);

export const apheresisTypes = [
  { name: d("Плазмаферез", "Plasmapheresis", "Plazmafereza"), text: d("Забирают плазму, клетки крови возвращают. Около 40–60 минут. Можно чаще, чем цельную кровь; интервал задаёт центр. Покалывание вокруг губ или в пальцах — реакция на консервант (цитрат): сразу скажи персоналу.", "Plasma is collected and blood cells returned. About 40–60 minutes. Can be done more often than whole blood; the centre sets the interval. Tingling around the lips or fingers is a reaction to the anticoagulant (citrate): tell the staff right away.", "Uzima se plazma, ćelije se vraćaju. Oko 40–60 minuta. Može češće od cele krvi; razmak određuje centar. Trnjenje oko usana ili u prstima je reakcija na citrat — odmah reci osoblju.") },
  { name: d("Тромбоцитаферез", "Plateletpheresis", "Trombocitafereza"), text: d("Забирают тромбоциты, нужен достаточный их уровень в крови. Около 60–90 минут. Перед ним особенно важно сказать врачу про аспирин и обезболивающие.", "Platelets are collected; you need a high enough platelet count. About 60–90 minutes. Telling the doctor about aspirin and painkillers matters especially here.", "Uzimaju se trombociti; potreban je dovoljan broj trombocita. Oko 60–90 minuta. Ovde je posebno važno reći lekaru za aspirin i lekove protiv bolova.") },
  { name: d("Эритроцитаферез", "Red cell apheresis", "Eritrocitafereza"), text: d("Забирают двойную дозу эритроцитов. Требования к весу и гемоглобину строже, а перерыв после процедуры дольше, чем после цельной крови.", "A double dose of red cells is collected. Weight and haemoglobin requirements are stricter, and the break afterwards is longer than after whole blood.", "Uzima se dvostruka doza eritrocita. Uslovi za težinu i hemoglobin su stroži, a pauza posle je duža nego posle cele krvi.") },
];

export const processSteps = [
  { t: d("Регистрация", "Registration", "Prijava"), m: "5–10'", x: d("Документ и анкета о здоровье на сербском (да/нет).", "ID and a yes/no health questionnaire in Serbian.", "Dokument i upitnik o zdravlju (da/ne).") },
  { t: d("Осмотр", "Check-up", "Pregled"), m: "10'", x: d("Гемоглобин из пальца, давление, пульс, температура, вес, разговор с врачом.", "Finger-prick haemoglobin, blood pressure, pulse, temperature, weight, a talk with a doctor.", "Hemoglobin iz prsta, pritisak, puls, temperatura, težina, razgovor sa lekarom.") },
  { t: d("Забор", "Donation", "Davanje"), m: "8–12'", x: d("Одноразовая стерильная система, ~450 мл из вены на локтевом сгибе плюс пробирки для анализов.", "Single-use sterile kit, about 450 ml from an arm vein plus sample tubes for testing.", "Sterilni pribor za jednokratnu upotrebu, oko 450 ml iz vene plus epruvete za testove.") },
  { t: d("Отдых", "Rest", "Odmor"), m: "15–20'", x: d("Вода и перекус, справка для работы.", "Water, a snack and a certificate for work.", "Voda, užina i potvrda za posao.") },
  { t: d("Лаборатория", "Lab", "Laboratorija"), m: "", x: d("Кровь проверяют на группу и резус, ВИЧ, гепатиты B и C, сифилис, затем делят на компоненты.", "Blood is tested for group and Rh, HIV, hepatitis B and C and syphilis, then split into components.", "Krv se testira na grupu i Rh, HIV, hepatitis B i C, sifilis, pa se deli na komponente.") },
];

export const testingNote = d(
  "Донация — не способ провериться на инфекции. Сразу после заражения есть «диагностическое окно», когда анализы ещё отрицательные, а кровь уже может заразить пациента. Если был риск — сдай анализы в специализированном месте (например, в Институте общественного здоровья), а не через донацию.",
  "Donating is not a way to get tested. Right after an infection there is a 'window period' when tests are still negative but the blood can already infect a patient. If you've had a risk, get tested at a dedicated service (for example, the Institute of Public Health), not by donating.",
  "Davanje krvi nije način da se testiraš. Odmah posle infekcije postoji „period prozora” kada su testovi još negativni, a krv već može zaraziti pacijenta. Ako je bilo rizika, testiraj se u specijalizovanoj službi (npr. Institut za javno zdravlje), a ne davanjem krvi.",
);

export const recoveryNote = d(
  "После донации объём жидкости восстанавливается за 24–48 часов, тромбоциты — за несколько дней, эритроциты и гемоглобин — за несколько недель и дольше, запасы железа — за несколько месяцев и дольше. Поэтому между сдачами цельной крови нужно 12 недель у мужчин и 16 недель у женщин.",
  "After donating, fluid volume recovers in 24–48 hours, platelets in a few days, red cells and haemoglobin in several weeks or longer, and iron stores in several months or longer. That's why whole-blood donations must be 12 weeks apart for men and 16 weeks for women.",
  "Posle davanja zapremina tečnosti se obnovi za 24–48 sati, trombociti za nekoliko dana, eritrociti i hemoglobin za nekoliko nedelja ili duže, a rezerve gvožđa za nekoliko meseci ili duže. Zato je razmak između davanja cele krvi 12 nedelja za muškarce i 16 za žene.",
);

// ABO/Rh compatibility — educational tables only.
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
// Plasma goes the other way round: AB plasma suits everyone, 0 plasma only 0.
export const ABO_GROUPS = ["0", "A", "B", "AB"];
export const PLASMA_CAN_GIVE_TO = { "0": ["0"], A: ["A", "0"], B: ["B", "0"], AB: ["0", "A", "B", "AB"] };
// Spoken names: in Russian groups are numbered (0 = first, A = second,
// B = third, AB = fourth), so "0−" is "первая отрицательная".
const GROUP_WORDS = {
  ru: { "0": "первая", A: "вторая", B: "третья", AB: "четвёртая", pos: "положительная", neg: "отрицательная" },
  en: { "0": "O", A: "A", B: "B", AB: "AB", pos: "positive", neg: "negative" },
  sr: { "0": "nulta", A: "A", B: "B", AB: "AB", pos: "pozitivna", neg: "negativna" },
};
export function bloodGroupName(group, lang) {
  if (!group) return "";
  const w = GROUP_WORDS[lang] || GROUP_WORDS.en;
  const abo = group.replace(/[+−-]/g, "");
  return `${w[abo]} ${group.endsWith("+") ? w.pos : w.neg}`;
}
export const aboOf = group => (group ? group.replace(/[+−-]/g, "") : "");

export const compatNote = d(
  "Таблицы учебные. Совместимость эритроцитов и плазмы различается. Эритроциты 0 Rh− часто используют в экстренных случаях, но «абсолютно универсального» донора нет: перед переливанием учитывают и другие антигены и антитела.",
  "These tables are for learning only. Red cell and plasma compatibility differ. 0 Rh− red cells are often used in emergencies, but there is no truly universal donor: other antigens and antibodies are checked before a transfusion.",
  "Tabele su edukativne. Kompatibilnost eritrocita i plazme se razlikuje. Eritrociti 0 Rh− se često koriste u hitnim slučajevima, ali apsolutno univerzalni davalac ne postoji: pre transfuzije se proveravaju i drugi antigeni i antitela.",
);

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
