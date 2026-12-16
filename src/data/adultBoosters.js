// Vaccines adults are advised to repeat or catch up on.
// Based on the Serbian "Pravilnik o programu obavezne i preporučene imunizacije stanovništva"
// (Sl. glasnik RS 23/2023) and WHO position papers. Reference only — the doctor decides.

const T = (ru, en, sr) => ({ ru, en, sr });

export const ADULT_SOURCE = T(
  "Правилник о программе обязательной и рекомендуемой иммунизации населения Сербии («Службени гласник РС» 23/2023), рекомендации ВОЗ",
  "Serbian Rulebook on mandatory and recommended immunisation (Official Gazette RS 23/2023), WHO recommendations",
  "Pravilnik o programu obavezne i preporučene imunizacije stanovništva (Sl. glasnik RS 23/2023), preporuke SZO",
);

// minAge / maxAge mark the entry as "relevant for you" for the user's age.
export const adultBoosters = [
  {
    id: "td",
    name: T("Столбняк и дифтерия (Td / Tdap)", "Tetanus and diphtheria (Td / Tdap)", "Tetanus i difterija (Td / Tdap)"),
    minAge: 30,
    who: T("Всем взрослым, особенно старше 30 лет.", "All adults, especially over 30.", "Svim odraslima, posebno starijim od 30 godina."),
    schedule: T(
      "В Сербии взрослым старше 30 лет рекомендуют одну дозу Tdap (вместе с коклюшем), затем Td каждые 10 лет. Если последняя прививка была больше 10 лет назад или дата неизвестна, пора повторить.",
      "In Serbia adults over 30 are advised one dose of Tdap (with pertussis), then Td every 10 years. If your last dose was over 10 years ago or you don't know, it's time for a booster.",
      "U Srbiji se odraslima starijim od 30 godina preporučuje jedna doza Tdap (sa velikim kašljem), zatim Td na svakih 10 godina. Ako je poslednja doza bila pre više od 10 godina ili ne znaš, vreme je za revakcinaciju.",
    ),
    why: T(
      "Защита после детских прививок держится около 10 лет. Столбняк можно получить от любой загрязнённой раны.",
      "Protection from childhood doses lasts about 10 years. Tetanus can come from any dirty wound.",
      "Zaštita iz detinjstva traje oko 10 godina. Tetanus se može dobiti od svake prljave rane.",
    ),
  },
  {
    id: "pertussis",
    name: T("Коклюш (в составе Tdap)", "Whooping cough (in Tdap)", "Veliki kašalj (u Tdap)"),
    who: T("Взрослым один раз; беременным и тем, кто будет общаться с младенцем.", "Adults once; pregnant women and anyone who will be around a newborn.", "Odraslima jednom; trudnicama i onima koji će biti u kontaktu sa bebom."),
    schedule: T(
      "Одна доза Tdap вместо очередной Td. Во многих странах беременным советуют Tdap в каждую беременность (обычно на 27–36 неделе). Уточни у гинеколога.",
      "One Tdap dose instead of a regular Td. Many countries advise Tdap in every pregnancy (usually at weeks 27–36). Ask your gynaecologist.",
      "Jedna doza Tdap umesto redovne Td. Mnoge zemlje preporučuju Tdap u svakoj trudnoći (obično od 27. do 36. nedelje). Pitaj ginekologa.",
    ),
    why: T(
      "Иммунитет к коклюшу проходит через 5–10 лет. Взрослые болеют легко, но могут заразить младенца, для которого коклюш опасен.",
      "Immunity to pertussis fades after 5–10 years. Adults get a mild illness but can infect a baby, for whom it is dangerous.",
      "Imunitet na veliki kašalj slabi posle 5–10 godina. Odrasli lakše obolevaju, ali mogu zaraziti bebu, za koju je opasan.",
    ),
  },
  {
    id: "mmr",
    name: T("Корь, краснуха, паротит (MMR)", "Measles, mumps, rubella (MMR)", "Male boginje, rubela, zauške (MMR)"),
    who: T("Если в детстве не было двух доз, нет записей или ты не болел(а) корью.", "If you didn't get two doses as a child, have no records, or never had measles.", "Ako u detinjstvu nisi primio/la dve doze, nemaš podatke ili nisi preležao/la male boginje."),
    schedule: T(
      "Недостающие дозы (до двух) с интервалом не меньше 4 недель. Можно сначала сдать анализ на антитела (IgG). Женщинам лучше привиться до беременности: после прививки 1 месяц нужно предохраняться.",
      "Missing doses (up to two) at least 4 weeks apart. You can test for antibodies (IgG) first. Women should get it before pregnancy and avoid getting pregnant for 1 month after.",
      "Propuštene doze (do dve) u razmaku od najmanje 4 nedelje. Može se prvo uraditi test na antitela (IgG). Ženama je bolje da se vakcinišu pre trudnoće i da mesec dana posle vakcine izbegavaju trudnoću.",
    ),
    why: T(
      "В Европе регулярно бывают вспышки кори. Многие взрослые получили в детстве только одну дозу.",
      "Measles outbreaks happen regularly in Europe. Many adults only got one dose as children.",
      "U Evropi redovno izbijaju epidemije malih boginja. Mnogi odrasli su u detinjstvu dobili samo jednu dozu.",
    ),
  },
  {
    id: "hepb",
    name: T("Гепатит B", "Hepatitis B", "Hepatitis B"),
    who: T("Если не прививали в детстве; особенно медработникам, людям с диабетом, болезнями печени и почек.", "If you weren't vaccinated as a child; especially healthcare workers and people with diabetes, liver or kidney disease.", "Ako nisi vakcinisan/a u detinjstvu; posebno zdravstvenim radnicima i osobama sa dijabetesom, bolestima jetre ili bubrega."),
    schedule: T(
      "Три дозы: 0, 1 и 6 месяцев. Если курс уже был, обычно повторять не нужно; медработникам советуют проверить антитела.",
      "Three doses at 0, 1 and 6 months. After a full course a booster is usually not needed; healthcare workers should check antibodies.",
      "Tri doze: 0, 1 i 6 meseci. Posle punog kursa revakcinacija obično nije potrebna; zdravstveni radnici treba da provere antitela.",
    ),
    why: T(
      "Передаётся через кровь и половым путём, может перейти в хронический гепатит и цирроз.",
      "Spreads through blood and sex and can become chronic hepatitis and cirrhosis.",
      "Prenosi se krvlju i polnim putem i može preći u hronični hepatitis i cirozu.",
    ),
  },
  {
    id: "flu",
    name: T("Грипп", "Influenza", "Grip"),
    minAge: 65,
    who: T("Всем желающим; особенно старше 65, беременным и людям с хроническими болезнями.", "Anyone; especially people over 65, pregnant women and people with chronic illness.", "Svima; posebno starijima od 65, trudnicama i hroničnim bolesnicima."),
    schedule: T(
      "Каждый год осенью (октябрь–ноябрь), новой вакциной сезона.",
      "Every year in autumn (October–November) with the new season's vaccine.",
      "Svake godine na jesen (oktobar–novembar), vakcinom za tu sezonu.",
    ),
    why: T(
      "Вирус меняется каждый год, а защита держится несколько месяцев.",
      "The virus changes every year and protection lasts a few months.",
      "Virus se menja svake godine, a zaštita traje nekoliko meseci.",
    ),
  },
  {
    id: "pneumo",
    name: T("Пневмококк", "Pneumococcus", "Pneumokok"),
    minAge: 65,
    who: T("Старше 65 лет и при хронических болезнях сердца, лёгких, диабете.", "Over 65, and with chronic heart or lung disease or diabetes.", "Starijima od 65 i osobama sa hroničnim bolestima srca, pluća ili dijabetesom."),
    schedule: T(
      "Обычно одна доза; схему подбирает врач.",
      "Usually one dose; the doctor chooses the schedule.",
      "Obično jedna doza; šemu određuje lekar.",
    ),
    why: T(
      "Защищает от тяжёлой пневмонии и менингита.",
      "Protects against severe pneumonia and meningitis.",
      "Štiti od teške upale pluća i meningitisa.",
    ),
  },
  {
    id: "varicella",
    name: T("Ветряная оспа", "Chickenpox", "Ovčije boginje"),
    who: T("Если не болел(а) и не прививался(ась).", "If you've never had it or been vaccinated.", "Ako ih nisi preležao/la i nisi vakcinisan/a."),
    schedule: T("Две дозы с интервалом 6 недель.", "Two doses 6 weeks apart.", "Dve doze u razmaku od 6 nedelja."),
    why: T(
      "У взрослых болезнь протекает тяжелее, чем у детей, и опасна при беременности.",
      "Adults get sicker than children, and it is dangerous in pregnancy.",
      "Kod odraslih bolest teže protiče nego kod dece i opasna je u trudnoći.",
    ),
  },
  {
    id: "hpv",
    name: T("ВПЧ (вирус папилломы человека)", "HPV", "HPV"),
    maxAge: 26,
    who: T("Молодым взрослым, которые не привиты; после 26 лет — по решению врача.", "Unvaccinated young adults; after 26, as your doctor advises.", "Nevakcinisanim mladim osobama; posle 26. godine po savetu lekara."),
    schedule: T("2–3 дозы в зависимости от возраста.", "2–3 doses depending on age.", "2–3 doze, zavisno od uzrasta."),
    why: T(
      "Защищает от рака шейки матки и других видов рака, связанных с ВПЧ.",
      "Protects against cervical cancer and other HPV-related cancers.",
      "Štiti od raka grlića materice i drugih karcinoma povezanih sa HPV.",
    ),
  },
];

export const adultNoRecordsText = T(
  "Если записей нет, врач может назначить анализ на антитела или просто привить заново: лишняя доза этих вакцин обычно безопасна. Возьми на приём любые документы о прививках из своей страны, даже на другом языке.",
  "If you have no records, the doctor may order an antibody test or simply vaccinate again: an extra dose of these vaccines is usually safe. Bring any vaccination papers from your home country, even in another language.",
  "Ako nemaš podatke, lekar može uputiti na test antitela ili te jednostavno ponovo vakcinisati: dodatna doza ovih vakcina je obično bezbedna. Ponesi sve papire o vakcinama iz svoje zemlje, i na drugom jeziku.",
);
