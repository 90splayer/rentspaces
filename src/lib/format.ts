export const SPACE_TYPES = [
  { value: "meeting_room", label: "Meeting room" },
  { value: "boardroom", label: "Boardroom" },
  { value: "training_room", label: "Training room" },
  { value: "event_hall", label: "Event hall" },
  { value: "coworking_desk", label: "Coworking desk" },
  { value: "private_office", label: "Private office" },
  { value: "studio", label: "Studio" },
  { value: "other", label: "Other space" },
] as const;
export const typeLabel = (v: string) => SPACE_TYPES.find((t) => t.value === v)?.label ?? "Space";

/** Integer kobo to a naira string. Whole naira when there are no kobo. */
export function naira(kobo: number): string {
  const whole = kobo % 100 === 0;
  return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 }).format(kobo / 100);
}
export const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
export function clock(minute: number): string {
  const h = Math.floor(minute / 60) % 24;
  const m = minute % 60;
  const ap = h >= 12 ? "pm" : "am";
  return `${h % 12 === 0 ? 12 : h % 12}${m ? `:${String(m).padStart(2, "0")}` : ""}${ap}`;
}
export function durationLabel(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = minutes / 60;
  return Number.isInteger(h) ? `${h} hour${h === 1 ? "" : "s"}` : `${Math.floor(h)}h ${minutes % 60}m`;
}
