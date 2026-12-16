// ─── GUIDANCE FOR IMMIGRANTS ─────────────────────────────────────────────────
// Shown only in the Russian and English interface (see hasImmigrantContent).
// Practical, not legal advice: rules change, so every block ends with "check".

export const donationImmigrants = {
  title: { ru: "Если ты иностранец", en: "If you're a foreigner" },
  withPermit: {
    label: { ru: "С ВНЖ (боравак)", en: "With a residence permit (boravak)" },
    items: [
      { ru: "Можно стать донором, если ты живёшь в Сербии и у тебя есть действующий временный или постоянный ВНЖ. Центры ориентируются на тех, кто здесь больше 6 месяцев: так тебя можно позвать снова и связаться, если анализ покажет проблему.", en: "You can donate if you live in Serbia and hold a valid temporary or permanent residence permit. Centres expect people who have been here for more than 6 months, so they can invite you again and reach you if a test shows a problem." },
      { ru: "Анкета на сербском. Попроси помочь на регистрации или заранее посмотри русский образец анкеты Красного Креста Сербии.", en: "The questionnaire is in Serbian. Ask for help at registration; a translated sample is available from the Red Cross of Serbia." },
      { ru: "Если работаешь в Сербии официально, по справке (potvrda) день донации — оплачиваемый выходной, обычно и следующий день тоже. Уточни у работодателя.", en: "If you're formally employed in Serbia, the certificate (potvrda) gives you a paid day off on donation day, usually the next day too. Check with your employer." },
      { ru: "Медицинская страховка для донации не нужна, сдача и анализы бесплатны.", en: "You don't need health insurance to donate; the donation and tests are free." },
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
  title: { ru: "Прививки для иностранцев", en: "Vaccines for foreigners" },
  withPermit: {
    label: { ru: "С ВНЖ и страховкой", en: "With a permit and health insurance" },
    items: [
      { ru: "Работаешь по контракту, открыл ИП (preduzetnik) или вписан в страховку члена семьи — у тебя есть обязательная страховка RFZO и личный номер страхователя (LBO).", en: "If you're employed, registered as an entrepreneur (preduzetnik) or covered by a family member, you have mandatory RFZO insurance and an insurance number (LBO)." },
      { ru: "Выбери терапевта (izabrani lekar) в Доме здравља по месту жительства. Прививки по госпрограмме — Td, КПК, гепатит B для групп риска, грипп для групп риска — бесплатно.", en: "Register with a GP (izabrani lekar) at your local Dom zdravlja. Vaccines in the national programme (Td, MMR, hepatitis B for risk groups, flu for risk groups) are free." },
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
      { ru: "Старый прививочный сертификат. Для садика и школы — с переводом судебного переводчика", en: "Your old vaccination record; for kindergarten and school, with a certified translation" },
      { ru: "Для детей — свидетельство о рождении", en: "Birth certificate for children" },
    ],
  },
  note: { ru: "Это справочная информация, а не юридическая консультация. Уточняй в своём Доме здравља.", en: "This is general guidance, not legal advice. Check with your Dom zdravlja." },
};
