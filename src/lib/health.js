import { DONATION_INTERVAL_DAYS } from "../data/donation.js";

function addDays(dateStr, days) {
  const d = new Date(dateStr + "T00:00");
  d.setDate(d.getDate() + days);
  return d;
}

// Next possible whole-blood donation under the Serbian rule (men 84, women 112 days).
// Only the interval is checked; other deferrals and the final decision are the doctor's.
// → { status: "none" | "eligible" | "wait", next?: Date, daysLeft?: number, last?: string }
export function donationStatus(records, gender) {
  const dated = (records || []).filter(r => r.date && (!r.type || r.type === "whole"))
    .sort((a, b) => b.date.localeCompare(a.date));
  if (dated.length === 0) return { status: "none" };
  const last = dated[0].date;
  const days = DONATION_INTERVAL_DAYS[gender] || DONATION_INTERVAL_DAYS.female;
  const next = addDays(last, days);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const daysLeft = Math.ceil((next - today) / 86400000);
  return daysLeft <= 0 ? { status: "eligible", last, next } : { status: "wait", last, next, daysLeft };
}

export function makeCalendarLink(plan, title) {
  const d = plan.date.replace(/-/g, "");
  const time = plan.time || "09:00";
  const [hh, mm] = time.split(":");
  const endH = String(Math.min(23, parseInt(hh, 10) + 1)).padStart(2, "0");
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//VaxSeal//EN", "BEGIN:VEVENT",
    `DTSTART:${d}T${hh}${mm}00`, `DTEND:${d}T${endH}${mm}00`,
    `SUMMARY:${title}`,
    plan.clinic ? `LOCATION:${plan.clinic}` : "",
    "BEGIN:VALARM", "TRIGGER:-PT2H", "ACTION:DISPLAY", `DESCRIPTION:${title}`, "END:VALARM",
    "END:VEVENT", "END:VCALENDAR",
  ].filter(Boolean).join("\r\n");
  return "data:text/calendar;charset=utf-8," + encodeURIComponent(ics);
}
