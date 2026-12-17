// GET /api/ics?title=…&date=YYYY-MM-DD&time=HH:MM&location=…
// Returns one calendar event as text/calendar, shown inline. iPhone Safari
// opens such a response straight in Apple Calendar's "Add event" sheet,
// while a downloaded data: file only lands in Files.
// Nothing is stored: the event is built from the query string.

const clean = (s, max) => String(s || "").replace(/[\r\n]+/g, " ").slice(0, max);
// RFC 5545 text escaping
const esc = s => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,");

export default function handler(req, res) {
  const q = req.query && Object.keys(req.query).length ? req.query : Object.fromEntries(new URL(req.url, "http://x").searchParams);
  const date = /^\d{4}-\d{2}-\d{2}$/.test(q.date) ? q.date : null;
  const time = /^\d{2}:\d{2}$/.test(q.time || "") ? q.time : "09:00";
  if (!date) { res.status(400).send("bad date"); return; }
  const title = clean(q.title, 120) || "VaxSeal";
  const location = clean(q.location, 200);
  const d = date.replace(/-/g, "");
  const [hh, mm] = time.split(":");
  const endH = String(Math.min(23, parseInt(hh, 10) + 1)).padStart(2, "0");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//VaxSeal//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${d}${hh}${mm}-${Buffer.from(title).toString("hex").slice(0, 24)}@vaxseal`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=Europe/Belgrade:${d}T${hh}${mm}00`,
    `DTEND;TZID=Europe/Belgrade:${d}T${endH}${mm}00`,
    `SUMMARY:${esc(title)}`,
    location ? `LOCATION:${esc(location)}` : "",
    "BEGIN:VALARM", "TRIGGER:-PT2H", "ACTION:DISPLAY", `DESCRIPTION:${esc(title)}`, "END:VALARM",
    "END:VEVENT", "END:VCALENDAR",
  ].filter(Boolean).join("\r\n");
  res.setHeader("Content-Type", "text/calendar; charset=utf-8");
  res.setHeader("Content-Disposition", 'inline; filename="vaxseal.ics"');
  res.setHeader("Cache-Control", "no-store");
  res.status(200).send(ics);
}
