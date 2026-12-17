// ─── SOURCES ─────────────────────────────────────────────────────────────────
// One place for every document the medical texts rely on. Sections list the
// keys they are based on (see SourceList in components/content.jsx).
// Foreign guidelines (WHO, American Red Cross, EDQM) explain the medicine;
// they do not set Serbian rules.

const T = (ru, en, sr) => ({ ru, en, sr });

// Date of the last medical revision of the texts (doctor's edits).
export const CONTENT_REVISED = "2026-12-17";

export const SOURCES = {
  pravilnikDonors: {
    label: T(
      "Правилник о даваоцима крви, «Службени гласник РС» 6/2019, изм. 54/2026",
      "Rulebook on blood donors, Official Gazette of Serbia 6/2019, amended 54/2026",
      "Pravilnik o davaocima krvi, „Sl. glasnik RS” 6/2019, izmene 54/2026",
    ),
    url: "https://pravno-informacioni-sistem.rs/SlGlasnikPortal/reg/viewAct/42d41c3d-702e-4f64-b06e-ceecc9021342",
  },
  redCrossCriteria: {
    label: T("Красный Крест Сербии: критерии для доноров", "Red Cross of Serbia: donor criteria", "Crveni krst Srbije: kriterijumi za davaoce"),
    url: "https://ddk.redcross.org.rs/Internal/Kriterijumi",
  },
  transfuzijaVojvodina: {
    label: T("Завод за трансфузију крви Војводине", "Blood Transfusion Institute of Vojvodina", "Zavod za transfuziju krvi Vojvodine"),
    url: "https://www.transfuzija.rs/",
  },
  whoDonorSelection: {
    label: T("ВОЗ: отбор доноров крови", "WHO: blood donor selection guidelines", "SZO: smernice za izbor davalaca krvi"),
    url: "https://www.who.int/publications/i/item/9789241548519",
  },
  arcPrepare: {
    label: T("Американский Красный Крест: до, во время и после донации", "American Red Cross: before, during and after", "Američki Crveni krst: pre, tokom i posle davanja"),
    url: "https://www.redcrossblood.org/donate-blood/blood-donation-process/before-during-after.html",
  },
  arcIron: {
    label: T("Американский Красный Крест: железо и донорство", "American Red Cross: iron and blood donors", "Američki Crveni krst: gvožđe i davaoci"),
    url: "https://www.redcrossblood.org/donate-blood/dlp/iron-informationforallblooddonors.html",
  },
  edqm: {
    label: T("EDQM: руководство по компонентам крови", "EDQM: Guide to blood components", "EDQM: vodič za komponente krvi"),
    url: "https://www.edqm.eu/",
  },
  batut2026: {
    label: T("Батут: методические указания по иммунизации на 2026 год", "Batut: immunisation guidance for 2026", "Batut: Stručno-metodološko uputstvo za imunizaciju 2026"),
    url: "https://www.batut.org.rs/download/SMU%20za%20sprovodjenje%20imunizacije%202026.pdf",
  },
  batutImmunization: {
    label: T("Батут: иммунизация", "Batut: immunisation", "Batut: imunizacija"),
    url: "https://www.batut.org.rs/index.php?content=3157",
  },
  program2027: {
    label: T(
      "Правилник о программе иммунизации на 2027–2029 годы, «Службени гласник РС» 71/2026",
      "Immunisation programme 2027–2029, Official Gazette of Serbia 71/2026",
      "Pravilnik o programu imunizacije 2027–2029, „Sl. glasnik RS” 71/2026",
    ),
    url: "https://pravno-informacioni-sistem.rs/eli/rep/sgrs/ministarstva/pravilnik/2026/71/4/reg",
  },
  whoPositions: {
    label: T("ВОЗ: позиции по вакцинам", "WHO vaccine position papers", "SZO: stavovi o vakcinama"),
    url: "https://www.who.int/teams/immunization-vaccines-and-biologicals/policies/position-papers/",
  },
  whoCatchUp: {
    label: T("ВОЗ: прерванная и отложенная вакцинация (таблица 3)", "WHO: interrupted or delayed immunisation (table 3)", "SZO: prekinuta ili odložena imunizacija (tabela 3)"),
    url: "https://www.who.int/publications/m/item/table-3-recommendations-for-interrupted-or-delayed-routine-immunization-summary-of-who-position-papers",
  },
  whoRabies: {
    label: T("ВОЗ: бешенство", "WHO: rabies", "SZO: besnilo"),
    url: "https://www.who.int/ru/news-room/fact-sheets/detail/rabies/",
  },
  whoHivPep: {
    label: T("ВОЗ: постконтактная профилактика ВИЧ", "WHO: HIV post-exposure prophylaxis", "SZO: postekspoziciona profilaksa HIV-a"),
    url: "https://www.who.int/publications/i/item/9789240095137",
  },
  alims: {
    label: T("ALIMS: зарегистрированные препараты", "ALIMS: registered medicines", "ALIMS: registrovani lekovi"),
    url: "https://www.alims.gov.rs/",
  },
  rfzo: {
    label: T("RFZO: медицинское страхование", "RFZO: health insurance fund", "RFZO: zdravstveno osiguranje"),
    url: "https://www.rfzo.rs/",
  },
};

export const sourceList = keys => keys.map(k => SOURCES[k]).filter(Boolean);
