// ─── "WHAT TO SAY" PHRASEBOOK ────────────────────────────────────────────────
// Serbian phrases (Cyrillic; the Latin transcription is generated with srLatin)
// with Russian and English meaning. Shown in the RU and EN interface only.

const g = (title, items) => ({ title, items });
const p = (ru, en, sr) => ({ ru, en, sr });

export const vaccinationPhrases = [
  g({ ru: "Записаться и прийти", en: "Booking and arriving" }, [
    p("Здравствуйте, я хочу сделать прививку.", "Hello, I'd like to get vaccinated.", "Добар дан, желим да примим вакцину."),
    p("Можно записаться на вакцинацию?", "Can I book a vaccination?", "Могу ли да закажем вакцинацију?"),
    p("Я иностранец, у меня есть ВНЖ и страховка.", "I'm a foreigner; I have a residence permit and insurance.", "Ја сам странац, имам боравак и здравствено осигурање."),
    p("У меня нет медицинской страховки. Сколько это стоит?", "I don't have health insurance. How much does it cost?", "Немам здравствено осигурање. Колико кошта?"),
  ]),
  g({ ru: "Объяснить, что нужно", en: "Explaining what you need" }, [
    p("Мне нужна прививка от столбняка и дифтерии.", "I need a tetanus and diphtheria shot.", "Потребна ми је вакцина против тетануса и дифтерије."),
    p("Мне нужна прививка от гриппа.", "I'd like a flu shot.", "Желим вакцину против грипа."),
    p("Мне нужна прививка от ВПЧ.", "I need the HPV vaccine.", "Потребна ми је ХПВ вакцина."),
    p("Я не знаю, какие прививки у меня были. Можно проверить?", "I don't know which vaccines I've had. Can you check?", "Не знам које сам вакцине примио. Може ли провера?"),
    p("Можно сдать анализ на антитела?", "Can I get an antibody test?", "Могу ли да урадим анализу на антитела?"),
  ]),
  g({ ru: "Важные вопросы", en: "Important questions" }, [
    p("Когда нужна следующая доза?", "When is the next dose due?", "Када је потребна следећа доза?"),
    p("Есть ли побочные эффекты?", "Are there side effects?", "Има ли нежељених ефеката?"),
    p("Можно ли мне эту прививку? У меня хроническое заболевание.", "Can I have this vaccine? I have a chronic condition.", "Могу ли да примим ову вакцину? Имам хронично обољење."),
    p("Дайте, пожалуйста, справку о прививке.", "Please give me a vaccination certificate.", "Молим вас потврду о вакцинацији."),
  ]),
  g({ ru: "Если что-то срочное", en: "If it's urgent" }, [
    p("Меня укусила собака, мне срочно нужна помощь.", "A dog bit me; I need help urgently.", "Ујео ме је пас, хитно ми треба помоћ."),
    p("Я порезался, нужна прививка от столбняка.", "I cut myself and need a tetanus shot.", "Посекао сам се, треба ми вакцина против тетануса."),
    p("Где ближайшая скорая помощь?", "Where is the nearest emergency department?", "Где је најближа хитна помоћ?"),
  ]),
];

export const donationPhrases = [
  g({ ru: "На регистрации", en: "At registration" }, [
    p("Здравствуйте, я хочу сдать кровь.", "Hello, I'd like to give blood.", "Добар дан, желео бих да дам крв."),
    p("Я сдаю кровь впервые.", "This is my first time donating.", "Први пут дајем крв."),
    p("Я иностранец. Вот мой паспорт и ВНЖ.", "I'm a foreigner. Here are my passport and residence permit.", "Ја сам странац. Изволите пасош и боравишну дозволу."),
    p("Помогите, пожалуйста, заполнить анкету.", "Could you help me fill in the form?", "Можете ли да ми помогнете да попуним упитник?"),
    p("Можно сдать плазму или тромбоциты?", "Can I donate plasma or platelets?", "Могу ли да дам плазму или тромбоците?"),
  ]),
  g({ ru: "У врача", en: "With the doctor" }, [
    p("Я принимаю лекарства: …", "I'm taking medication: …", "Пијем лекове: …"),
    p("Месяц назад мне сделали прививку.", "I had a vaccine a month ago.", "Пре месец дана сам примио вакцину."),
    p("Полгода назад я сделал(а) татуировку.", "I got a tattoo six months ago.", "Пре шест месеци сам урадио тетоважу."),
    p("Я позавтракал(а).", "I've had breakfast.", "Доручковао сам."),
  ]),
  g({ ru: "После сдачи", en: "After donating" }, [
    p("Мне нехорошо, кружится голова.", "I don't feel well; I'm dizzy.", "Није ми добро, врти ми се у глави."),
    p("Нужна справка для работы.", "I need a certificate for work.", "Треба ми потврда за посао."),
    p("Какая у меня группа крови?", "What is my blood group?", "Која је моја крвна група?"),
    p("Когда можно прийти снова?", "When can I come again?", "Када могу поново да дођем?"),
  ]),
];

export const phraseTips = {
  vaccination: [
    { ru: "В государственной поликлинике (Дом здравља) нужен LBO — номер страхователя. Без него — платно или только экстренная помощь.", en: "Public clinics (Dom zdravlja) need your LBO insurance number. Without it you pay, or get emergency care only." },
    { ru: "Многие врачи понимают английский. Если сложно — начни с «Да ли говорите енглески?»", en: "Many doctors understand English. Start with “Da li govorite engleski?”" },
    { ru: "Возьми паспорт или карту ВНЖ и, если есть, старый прививочный сертификат.", en: "Bring your passport or permit card and your old vaccination record if you have one." },
  ],
  donation: [
    { ru: "Анкета — это вопросы «да/нет». Если не понимаешь вопрос, лучше переспросить, чем ответить наугад.", en: "The form is yes/no questions. If you don't understand one, ask rather than guess." },
    { ru: "Сербский и русский похожи: говори медленно и просто — тебя поймут.", en: "Staff are used to foreigners. Speak slowly; many understand English." },
  ],
};
