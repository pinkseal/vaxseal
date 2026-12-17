// ─── TERMS OF USE ────────────────────────────────────────────────────────────
// Plain-language terms. Not reviewed by a lawyer: worth a legal check before
// a public launch.

const T = (ru, en, sr) => ({ ru, en, sr });

export const TERMS_UPDATED = "2026-12-17";

export const terms = [
  {
    h: T("1. Что это за приложение", "1. What this app is", "1. Šta je ova aplikacija"),
    p: T(
      "VaxSeal — личный журнал прививок и донорства крови и справочник о том, где и как это сделать в Сербии. Приложение бесплатное и не является медицинским изделием, медицинской картой или официальным документом. Записи в журнале предназначены только для личного пользования и не являются официальной медицинской документацией.",
      "VaxSeal is a personal logbook of vaccinations and blood donations and a guide to where and how to do both in Serbia. It is free and is not a medical device, a medical record or an official document. Logbook entries are for personal use only and are not official medical records.",
      "VaxSeal je lični dnevnik vakcina i davanja krvi i vodič o tome gde i kako to uraditi u Srbiji. Besplatan je i nije medicinsko sredstvo, zdravstveni karton niti zvanični dokument. Zapisi u dnevniku su samo za ličnu upotrebu i nisu zvanična medicinska dokumentacija."),
  },
  {
    h: T("2. Это не медицинская консультация", "2. Not medical advice", "2. Ovo nije medicinski savet"),
    p: T(
      "Вся информация в приложении — справочная и общая. Она не заменяет консультацию врача, не является диагнозом, назначением или рекомендацией к лечению. Решение о прививке или о допуске к донорству принимает только врач. При угрозе жизни звони 194 или 112.",
      "Everything in the app is general reference information. It does not replace a doctor, and it is not a diagnosis, a prescription or treatment advice. Only a doctor decides whether you should be vaccinated or may donate blood. In an emergency call 194 or 112.",
      "Sve informacije u aplikaciji su opšte i informativne. Ne zamenjuju lekara i nisu dijagnoza, recept niti savet za lečenje. O vakcinaciji i davanju krvi odlučuje isključivo lekar. U hitnim slučajevima pozovi 194 ili 112."),
  },
  {
    h: T("3. Точность информации", "3. Accuracy", "3. Tačnost informacija"),
    p: T(
      "Мы собираем сведения из открытых источников (сербские правила отбора доноров, сайты ITKS, Красного Креста, Домов здравља) и стараемся держать их актуальными, но не гарантируем полноту и точность. Правила, адреса, часы работы и требования к документам могут измениться — уточняй их в учреждении перед визитом. Рекомендации, которые публикует администратор, пересказывают источник и тоже носят справочный характер.",
      "We collect information from public sources (Serbian donor selection rules, the websites of ITKS, the Red Cross and Dom zdravlja) and try to keep it current, but we don't guarantee it is complete or accurate. Rules, addresses, opening hours and document requirements change: check with the institution before you go. Notices published by the administrator summarise their source and are also for reference only.",
      "Podatke prikupljamo iz javnih izvora (pravila za izbor davalaca, sajtovi ITKS, Crvenog krsta, domova zdravlja) i trudimo se da budu ažurni, ali ne garantujemo potpunost ni tačnost. Pravila, adrese, radno vreme i potrebna dokumenta se menjaju — proveri u ustanovi pre posete. Preporuke koje objavljuje administrator prenose izvor i takođe su informativne."),
  },
  {
    h: T("4. Где хранятся твои данные", "4. Where your data is stored", "4. Gde se čuvaju tvoji podaci"),
    p: T(
      "Всё, что ты вводишь (возраст, пол, город, группа крови, прививки, донации, заболевания, заметки), хранится только в памяти твоего браузера на этом устройстве (localStorage). Мы не создаём аккаунты и не отправляем эти данные на сервер. Если очистить данные браузера, удалить приложение или сменить устройство, журнал пропадёт — сохраняй резервную копию в файл (раздел «Журнал»). Файл резервной копии хранится там, куда ты его сохранишь, и за его сохранность отвечаешь ты.",
      "Everything you enter (age, sex, city, blood group, vaccines, donations, conditions, notes) is stored only in your browser on this device (localStorage). We don't create accounts and don't send this data to a server. If you clear browser data, remove the app or switch devices, the logbook is lost: save a backup file (in Logbook). The backup file is stored wherever you save it, and keeping it safe is up to you.",
      "Sve što uneseš (godine, pol, grad, krvna grupa, vakcine, davanja, bolesti, beleške) čuva se samo u pregledaču na ovom uređaju (localStorage). Ne pravimo naloge i ne šaljemo te podatke na server. Ako obrišeš podatke pregledača ili promeniš uređaj, dnevnik nestaje — sačuvaj rezervnu kopiju u fajl (odeljak „Dnevnik”). Za čuvanje tog fajla odgovoran/na si ti."),
  },
  {
    h: T("5. Сторонние сервисы", "5. Third-party services", "5. Usluge trećih strana"),
    p: T(
      "Карта показывается через Google Maps, ссылки ведут на сайты учреждений и Google Maps — на них действуют их собственные правила и политика конфиденциальности. Для подсчёта посещений используется Vercel Web Analytics: он собирает обезличенную статистику (страницы, страна, тип устройства) без cookies и без данных из журнала. Новости о мобильных пунктах подгружаются с сайта itks.rs.",
      "The map is shown via Google Maps, and links lead to institutions' websites and Google Maps, which have their own terms and privacy policies. Visits are counted with Vercel Web Analytics, which collects anonymous statistics (pages, country, device type) without cookies and without any logbook data. Mobile donation news is loaded from itks.rs.",
      "Mapa se prikazuje preko Google Maps, a linkovi vode na sajtove ustanova i Google Maps, koji imaju sopstvena pravila i politiku privatnosti. Posete se broje preko Vercel Web Analytics — anonimna statistika (stranice, zemlja, tip uređaja) bez kolačića i bez podataka iz dnevnika. Vesti o mobilnim punktovima preuzimaju se sa itks.rs."),
  },
  {
    h: T("6. Ограничение ответственности", "6. Limitation of liability", "6. Ograničenje odgovornosti"),
    p: T(
      "Приложение предоставляется «как есть». Ты пользуешься им на свой риск. Авторы не несут ответственности за решения о здоровье, принятые на основе информации из приложения, за последствия неточной или устаревшей информации, за потерю данных, перебои в работе и за содержание сторонних сайтов.",
      "The app is provided “as is” and you use it at your own risk. The authors are not liable for health decisions made on the basis of information in the app, for the consequences of inaccurate or outdated information, for data loss, for downtime, or for the content of third-party websites.",
      "Aplikacija se pruža „kakva jeste” i koristiš je na sopstveni rizik. Autori ne odgovaraju za odluke o zdravlju donete na osnovu informacija iz aplikacije, za posledice netačnih ili zastarelih informacija, za gubitak podataka, prekide u radu niti za sadržaj sajtova trećih strana."),
  },
  {
    h: T("7. Возраст", "7. Age", "7. Uzrast"),
    p: T(
      "Приложение рассчитано на взрослых. Сдавать кровь в Сербии можно с 18 лет.",
      "The app is meant for adults. In Serbia you can donate blood from age 18.",
      "Aplikacija je namenjena odraslima. U Srbiji krv možeš davati od 18. godine."),
  },
  {
    h: T("8. Изменения", "8. Changes", "8. Izmene"),
    p: T(
      "Мы можем обновлять приложение и это соглашение. Дата последней редакции указана ниже. Продолжая пользоваться приложением после изменений, ты принимаешь новую редакцию.",
      "We may update the app and these terms. The date of the latest version is shown below. By continuing to use the app after a change, you accept the new version.",
      "Možemo menjati aplikaciju i ove uslove. Datum poslednje verzije je naveden ispod. Nastavkom korišćenja posle izmena prihvataš novu verziju."),
  },
];
