/** Format an order's delivery window in Dhaka local time. */

function dhausFmt(
  pattern: Intl.DateTimeFormatOptions,
): Intl.DateTimeFormat {
  return new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", ...pattern });
}

const dateFmt = dhausFmt({ day: "numeric", month: "short", year: "numeric" });
const timeFmt = dhausFmt({ hour: "2-digit", minute: "2-digit" });

export function formatSlotWindow(startISO: string, endISO?: string | null): string {
  const start = new Date(startISO);
  const end = endISO ? new Date(endISO) : start;
  const startText = `${dateFmt.format(start)}, ${timeFmt.format(start)}`;
  const endText = `${dateFmt.format(end)}, ${timeFmt.format(end)}`;
  return `${startText} → ${endText}`;
}

/** Short "14:00–16:00" for compact list rows. */
export function formatSlotShort(startISO: string): string {
  const date = new Date(startISO);
  const day = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "Asia/Dhaka" }).format(date);
  const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Dhaka" }).format(date);
  return `${day}, ${time}`;
}
