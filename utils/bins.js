import { addDays, format } from "date-fns";

// Colours follow the council leaflets; `big` colours the hero mascot bin.
export const binTypes = {
  "domestic waste": {
    label: "Domestic waste",
    headline: ["Black", "bin"],
    color: "#373936",
    big: { body: "#343634", shade: "#21221f", lid: "#4a4b47", face: "#fffdf4" },
  },
  recycling: {
    label: "Recycling",
    headline: ["Recycling"],
    color: "#67e8f9",
    big: { body: "#67e8f9", shade: "#2fbfd6", lid: "#a5f0fb", face: "#21221f" },
  },
  "paper and card": {
    label: "Paper and card",
    headline: ["Paper", "& card"],
    color: "#bc92ef",
    big: { body: "#bc92ef", shade: "#946bd4", lid: "#d6bdf7", face: "#21221f" },
  },
  "green waste": {
    label: "Green waste",
    headline: ["Green", "bin"],
    color: "#77bc48",
    big: { body: "#77bc48", shade: "#55962e", lid: "#9cd471", face: "#21221f" },
  },
};

// "2026-12-15" -> local midnight on that day (new Date("2026-12-15") would be UTC midnight).
export function parseDay(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

// Today's date in the UK as "YYYY-MM-DD", whatever time zone the server runs in.
export function londonToday() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(new Date());
}

export function toIsoDay(date) {
  return format(date, "yyyy-MM-dd");
}

// All-day events with a reminder at 8pm the night before.
export function buildIcs(collections) {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//louthbin//Louth Bin//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:Louth Bin",
  ];
  for (const { date, name } of collections) {
    const label = binTypes[name]?.label ?? name;
    const start = date.replaceAll("-", "");
    const end = toIsoDay(addDays(parseDay(date), 1)).replaceAll("-", "");
    lines.push(
      "BEGIN:VEVENT",
      `UID:${start}-${name.replaceAll(" ", "-")}@louthb.in`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${end}`,
      `SUMMARY:${label} – out by 5:30am`,
      "TRANSP:TRANSPARENT",
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:Bin night: ${label.toLowerCase()} goes out`,
      "TRIGGER:-PT4H",
      "END:VALARM",
      "END:VEVENT"
    );
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n") + "\r\n";
}
