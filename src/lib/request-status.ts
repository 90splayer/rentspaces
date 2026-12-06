import type { MyRequest } from "@/server/marketplace/requests";

export type Tone = "wait" | "ok" | "muted" | "warn";
/** What the renter sees, in plain words, for a request and (once it exists) the booking made from it. */
export function describeStatus(r: Pick<MyRequest, "status" | "bookingStatus" | "past">): { label: string; tone: Tone; active: boolean } {
  if (r.status === "new") return r.past ? { label: "Time has passed", tone: "muted", active: false } : { label: "Waiting for the venue", tone: "wait", active: true };
  if (r.status === "declined") return { label: "Declined by the venue", tone: "muted", active: false };
  if (r.status === "cancelled") return { label: "Cancelled by you", tone: "muted", active: false };
  switch (r.bookingStatus) {
    case "confirmed": return { label: r.past ? "Completed" : "Confirmed", tone: "ok", active: !r.past };
    case "completed": return { label: "Completed", tone: "ok", active: false };
    case "pending": return { label: "Accepted, being arranged", tone: "wait", active: !r.past };
    case "held": return { label: "Held for you", tone: "wait", active: !r.past };
    case "cancelled": return { label: "Cancelled by the venue", tone: "warn", active: false };
    case "no_show": return { label: "Marked as no-show", tone: "warn", active: false };
    default: return { label: "Accepted", tone: "ok", active: !r.past };
  }
}
