// Exports a novena's remaining days as an .ics calendar file — a simple,
// immediate stand-in for push notifications: the events land in the phone's
// native Calendar/Reminders app today, no server-side push infra required.

import { Novena } from "@/lib/devotions-content/novenas";

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function formatICSDate(d: Date): string {
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
}

function escapeICS(text: string): string {
  return text.replace(/[\\;,]/g, (m) => "\\" + m).replace(/\n/g, "\\n");
}

function uid(novenaId: string, day: number): string {
  return `devotions-${novenaId}-day${day}@meta-tutor`;
}

// `startDate` is the calendar date day 1 lands on (today, if starting fresh,
// or the novena's actual recorded start date if already in progress).
export function buildNovenaICS(novena: Novena, startDate: Date, fromDay: number = 1): string {
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Meta Tutor//Devotions//EN",
    "CALSCALE:GREGORIAN",
  ];

  for (const day of novena.days) {
    if (day.day < fromDay) continue;
    const eventDate = new Date(startDate);
    eventDate.setDate(eventDate.getDate() + (day.day - 1));
    const dateStr = formatICSDate(eventDate);

    lines.push(
      "BEGIN:VEVENT",
      `UID:${uid(novena.id, day.day)}`,
      `DTSTAMP:${dateStr}T080000Z`,
      `DTSTART;VALUE=DATE:${dateStr}`,
      `SUMMARY:${escapeICS(`🙏 ${novena.title} — Day ${day.day}`)}`,
      `DESCRIPTION:${escapeICS(`${day.title}\\n\\n${day.prayer}`)}`,
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      "TRIGGER:-PT0M",
      `DESCRIPTION:${escapeICS(`Day ${day.day} of ${novena.title}`)}`,
      "END:VALARM",
      "END:VEVENT"
    );
  }

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

export function downloadNovenaICS(novena: Novena, startDate: Date, fromDay: number = 1) {
  const ics = buildNovenaICS(novena, startDate, fromDay);
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${novena.id}-reminders.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
