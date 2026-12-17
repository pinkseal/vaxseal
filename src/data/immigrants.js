// ─── GUIDANCE FOR IMMIGRANTS ─────────────────────────────────────────────────
// Shown only in the Russian and English interface (see hasImmigrantContent).
// Practical, not legal advice: rules change, so every block ends with "check".

export const donationImmigrants = {
  title: { ru: "Иностранным гражданам", en: "For foreign nationals" },
  withPermit: {
    label: { ru: "С ВНЖ (боравак)", en: "With a residence permit (boravak)" },
    items: [
      { ru: "Медицинская пригодность и административный допуск — разные вещи. Центры различают туристов, временное и постоянное проживание; какие документы и какой срок проживания нужны, решает конкретный центр — уточни до визита. Обычно ориентируются на тех, кто живёт здесь давно: так с донором можно связаться, если анализ покажет проблему.", en: "Being medically fit and being administratively accepted are different things. Centres distinguish tourists, temporary and permanent residents; each centre decides which documents and length of stay it requires, so check before you go. They usually expect people who have lived here for a while, so they can reach you if a test shows a problem." },
      { ru: "Анкета на сербском. Попроси помочь на регистрации или заранее посмотри русский образец анкеты Красного Креста Сербии.", en: "The questionnaire is in Serbian. Ask for help at registration; a translated sample is available from the Red Cross of Serbia." },
      { ru: "Если работаешь в Сербии официально, по справке (potvrda) день донации — оплачиваемый выходной, обычно и следующий день тоже. Уточни у работодателя.", en: "If you're formally employed in Serbia, the certificate (potvrda) gives you a paid day off on donation day, usually the next day too. Check with your employer." },
      { ru: "Сдача крови бесплатна. Донация — не способ бесплатно провериться на инфекции: из-за «диагностического окна» недавнюю инфекцию анализы могут не показать.", en: "Donating is free. It is not a way to get tested for free: because of the window period, tests may miss a recent infection." },
    ],
  },
  withoutPermit: {
    label: { ru: "Без ВНЖ", en: "Without a residence permit" },
    items: [
      { ru: "Туристов и тех, кто в стране по безвизу, обычно не принимают как постоянных доноров. Иногда исключение делают по направлению для конкретного пациента — звони в центр заранее.", en: "Tourists and visa-free visitors are usually not accepted as regular donors. Exceptions are sometimes made for a directed donation to a specific patient; call the centre first." },
      { ru: "Пока ждёшь ВНЖ, можно помочь иначе: волонтёрством в Красном Кресте или привести на акцию друзей с документами.", en: "While your permit is pending you can still help: volunteer with the Red Cross or bring friends who have documents." },
      { ru: "В чатах пишут, что донором можно стать «по 6 белым картонам», то есть по регистрации места пребывания за полгода без ВНЖ. Официального подтверждения этому нет: белый картон — это только регистрация адреса, а не разрешение на проживание. Гайды для иностранцев называют условием ВНЖ. Если хочешь попробовать с белыми картонами — сначала позвони в центр.", en: "Chats claim you can donate with “6 white cards”, i.e. six months of address registrations without a permit. There's no official confirmation: the white card (beli karton) only registers your address and is not a residence permit. Guides for foreigners name a residence permit as the requirement. If you want to try with white cards, call the centre first." },
    ],
  },
  documents: {
    label: { ru: "Документы", en: "Documents" },
    items: [
      { ru: "Заграничный паспорт", en: "Passport" },
      { ru: "Карта ВНЖ (дозвола за привремени / стални боравак) или единое разрешение", en: "Residence permit card (temporary / permanent) or single permit" },
      { ru: "Адрес в Сербии и телефон — их впишут в анкету", en: "Your Serbian address and phone number for the form" },
      { ru: "Если знаешь — группа крови и даты прошлых донаций в другой стране", en: "If known: your blood group and dates of past donations abroad" },
    ],
  },
  note: { ru: "Правила центров могут отличаться. Перед первым визитом позвони: Белград +381 11 244 2651.", en: "Centres may apply rules differently. Call before your first visit: Belgrade +381 11 244 2651." },
};

export const vaccinationImmigrants = {
  title: { ru: "Иностранным гражданам", en: "For foreign nationals" },
  withPermit: {
    label: { ru: "С ВНЖ и страховкой", en: "With a permit and health insurance" },
    items: [
      { ru: "Работаешь по контракту, открыл ИП (preduzetnik) или вписан в страховку члена семьи — у тебя есть обязательная страховка RFZO и личный номер страхователя (LBO).", en: "If you're employed, registered as an entrepreneur (preduzetnik) or covered by a family member, you have mandatory RFZO insurance and an insurance number (LBO)." },
      { ru: "Выбери терапевта (izabrani lekar) в Доме здравља по месту жительства. Бесплатна ли конкретная прививка, зависит от программы иммунизации, показаний, твоего правового статуса и страховки: ВНЖ, частная страховка и RFZO — не одно и то же. Уточни у врача.", en: "Register with a GP (izabrani lekar) at your local Dom zdravlja. Whether a given vaccine is free depends on the immunisation programme, your medical indication, legal status and insurance: a residence permit, private insurance and RFZO cover are not the same thing. Ask your doctor." },
      { ru: "Дети, которые живут в Сербии, прививаются по сербскому календарю. Для садика и школы нужна справка о прививках.", en: "Children living in Serbia follow the Serbian schedule. Kindergartens and schools ask for a vaccination certificate." },
    ],
  },
  permitNoInsurance: {
    label: { ru: "С ВНЖ, но без страховки", en: "Permit but no insurance" },
    items: [
      { ru: "Например, ВНЖ по недвижимости или по воссоединению без вписки в страховку. Можно оформить добровольную страховку RFZO или привиться платно.", en: "For example, a permit based on property or family reunion without being added to insurance. You can take voluntary RFZO cover or pay per vaccine." },
    ],
  },
  withoutPermit: {
    label: { ru: "Без ВНЖ", en: "Without a residence permit" },
    items: [
      { ru: "Платно: Городской институт общественного здоровья (Белград, Булевар деспота Стефана 54а), Институт общественного здоровья Воеводины (Нови-Сад), частные клиники.", en: "Paid: the City Institute of Public Health (Belgrade, Bulevar despota Stefana 54a), the Institute of Public Health of Vojvodina (Novi Sad), private clinics." },
      { ru: "Экстренная помощь после укуса животного или грязной раны (бешенство, столбняк) доступна всем — иди в хитну помоћ, без страховки её могут выставить счётом.", en: "Emergency care after an animal bite or a dirty wound (rabies, tetanus) is available to everyone: go to the emergency department. Without insurance you may be billed." },
    ],
  },
  documents: {
    label: { ru: "Документы", en: "Documents" },
    items: [
      { ru: "Паспорт и карта ВНЖ", en: "Passport and residence permit card" },
      { ru: "Здравствена картица или подтверждение страховки (для бесплатных прививок)", en: "Health insurance card or proof of insurance (for free vaccines)" },
      { ru: "Старые записи о прививках. Нужен ли перевод (и какой) — зависит от учреждения. Если записей нет, врач решает: анализ на антитела или догоняющая вакцинация", en: "Your old vaccination records. Whether a translation is needed, and what kind, depends on the institution. With no records, the doctor decides between an antibody test and catch-up vaccination" },
      { ru: "Для детей — свидетельство о рождении", en: "Birth certificate for children" },
    ],
  },
  note: { ru: "Это справочная информация, а не юридическая консультация. Уточняй в своём Доме здравља.", en: "This is general guidance, not legal advice. Check with your Dom zdravlja." },
};
