"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useActionState } from "react";
import { requestAction, type FormState } from "@/app/actions";
import { durationLabel, naira } from "@/lib/format";

interface Slots { date: string; priceMinor: number | null; slots: { start: string; endLabel: string }[]; message: string | null }

/** Real free times for one day, straight from the venue's calendar. */
export function AvailabilityPicker({ spaceId, today, maxDate, durations, capacity, user, initial }: { spaceId: string; today: string; maxDate: string; durations: number[]; capacity: number; user: { fullName: string; phone: string | null } | null; initial: { date?: string; len?: number; start?: string } }) {
  const [date, setDate] = useState(initial.date && initial.date >= today && initial.date <= maxDate ? initial.date : today);
  const [duration, setDuration] = useState(initial.len && durations.includes(initial.len) ? initial.len : (durations[0] ?? 60));
  const key = `${date}|${duration}`;
  // Results are stored with the question they answer, so a stale answer is never shown and no state is set synchronously in the effect.
  const [answer, setAnswer] = useState<{ key: string; data?: Slots; error?: string } | null>(null);
  const [pick, setPick] = useState<{ key: string; start: string } | null>(initial.start ? { key: `${initial.date && initial.date >= today && initial.date <= maxDate ? initial.date : today}|${initial.len && durations.includes(initial.len) ? initial.len : (durations[0] ?? 60)}`, start: initial.start } : null);

  useEffect(() => {
    const ctl = new AbortController();
    fetch(`/api/spaces/${spaceId}/slots?date=${date}&duration=${duration}`, { signal: ctl.signal })
      .then(async (r) => {
        const body = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(body.error ?? "Couldn't load times.");
        setAnswer({ key: `${date}|${duration}`, data: body });
      })
      .catch((e) => { if (!ctl.signal.aborted) setAnswer({ key: `${date}|${duration}`, error: e instanceof Error ? e.message : "Couldn't load times." }); });
    return () => ctl.abort();
  }, [spaceId, date, duration]);

  const current = answer?.key === key ? answer : null;
  const state: { status: "loading" } | { status: "error"; message: string } | { status: "ok"; data: Slots } = !current ? { status: "loading" } : current.error ? { status: "error", message: current.error } : { status: "ok", data: current.data! };
  const picked = pick?.key === key ? pick.start : null;
  const setPicked = (start: string) => setPick({ key, start });

  const slot = state.status === "ok" ? state.data.slots.find((s) => s.start === picked) : undefined;
  const nice = new Date(`${date}T12:00:00Z`).toLocaleDateString("en-NG", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
  const input = "mt-1 block w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm";
  const back = `/spaces/${spaceId}?date=${date}&len=${duration}${slot ? `&start=${slot.start}` : ""}`;
  const [sent, formAction, pending] = useActionState<FormState, FormData>(requestAction, {});

  if (sent.sent) {
    const r = sent.sent;
    return (
      <div role="status" className="rounded-xl bg-ok-soft p-4 text-sm">
        <p className="text-base font-semibold text-ok">Request sent</p>
        <p className="mt-2 text-brand-700">{r.spaceName}{r.businessName ? `, ${r.businessName}` : ""}<br />{r.when}</p>
        <p className="mt-2 text-brand-600">Nothing is reserved yet. The venue will confirm or reply, and we will email you{r.emailSent ? "" : " (we couldn't send a copy just now, but it is saved in your account)"}. Reference <b>{r.reference}</b>.</p>
        <Link href="/account" className="mt-3 inline-block rounded-lg bg-brand-800 px-4 py-2 font-semibold text-white hover:bg-brand-700">View my requests</Link>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="pick-date" className="text-xs font-semibold uppercase tracking-wide text-brand-500">Date</label>
          <input id="pick-date" type="date" min={today} max={maxDate} value={date} onChange={(e) => e.target.value && setDate(e.target.value)} className={input} />
        </div>
        <div>
          <label htmlFor="pick-len" className="text-xs font-semibold uppercase tracking-wide text-brand-500">For how long</label>
          <select id="pick-len" value={duration} onChange={(e) => setDuration(Number(e.target.value))} className={input}>
            {durations.map((d) => <option key={d} value={d}>{durationLabel(d)}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-4 min-h-24" aria-live="polite">
        {state.status === "loading" && <p className="text-sm text-muted">Checking the calendar…</p>}
        {state.status === "error" && <p role="alert" className="text-sm text-danger">{state.message}</p>}
        {state.status === "ok" && state.data.slots.length === 0 && <p className="rounded-lg bg-brand-50 p-3 text-sm text-brand-600">{state.data.message}</p>}
        {state.status === "ok" && state.data.slots.length > 0 && (
          <>
            <p className="text-sm text-muted">Free start times{state.data.priceMinor != null && <> · <span className="font-semibold text-brand-800">{naira(state.data.priceMinor)}</span> for {durationLabel(duration)}</>}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {state.data.slots.map((s) => (
                <li key={s.start}>
                  <button type="button" aria-pressed={picked === s.start} onClick={() => setPicked(s.start)} className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${picked === s.start ? "border-accent-600 bg-accent-600 text-white" : "border-line bg-white text-brand-700 hover:border-accent-500"}`}>{s.start}</button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      {!slot ? (
        <p className="mt-4 text-xs text-muted">Pick a start time to continue.</p>
      ) : !user ? (
        <div className="mt-4 rounded-xl bg-brand-50 p-4 text-sm">
          <p className="font-semibold text-brand-800">{nice}, {slot.start} – {slot.endLabel}</p>
          <p className="mt-1 text-muted">Sign in or create a free account to send your request to the venue.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href={`/signin?next=${encodeURIComponent(back)}`} className="rounded-lg bg-accent-600 px-4 py-2 font-semibold text-white hover:bg-accent-700">Sign in</Link>
            <Link href={`/signup?next=${encodeURIComponent(back)}`} className="rounded-lg border border-line bg-white px-4 py-2 font-semibold text-brand-700 hover:bg-brand-50">Create account</Link>
          </div>
        </div>
      ) : (
        <form action={formAction} className="mt-4 space-y-3 rounded-xl bg-brand-50 p-4 text-sm">
          <p className="font-semibold text-brand-800">{nice}, {slot.start} – {slot.endLabel}</p>
          <input type="hidden" name="spaceId" value={spaceId} />
          <input type="hidden" name="date" value={date} />
          <input type="hidden" name="startTime" value={slot.start} />
          <input type="hidden" name="durationMinutes" value={duration} />
          {sent.error && <p role="alert" className="rounded-lg border border-danger/30 bg-red-50 px-3 py-2 text-danger">{sent.error}</p>}
          <div>
            <label htmlFor="rq-phone" className="text-xs font-semibold uppercase tracking-wide text-brand-500">Phone the venue can call</label>
            <input id="rq-phone" name="phone" type="tel" required autoComplete="tel" defaultValue={user.phone ?? ""} aria-invalid={!!sent.fieldErrors?.phone} className={input} />
            {sent.fieldErrors?.phone && <p className="mt-1 text-xs text-danger">{sent.fieldErrors.phone}</p>}
          </div>
          <div>
            <label htmlFor="rq-guests" className="text-xs font-semibold uppercase tracking-wide text-brand-500">How many people? (optional)</label>
            <input id="rq-guests" name="guests" type="number" min={1} max={capacity} inputMode="numeric" className={input} />
            {sent.fieldErrors?.guests && <p className="mt-1 text-xs text-danger">{sent.fieldErrors.guests}</p>}
          </div>
          <div>
            <label htmlFor="rq-msg" className="text-xs font-semibold uppercase tracking-wide text-brand-500">Message to the venue (optional)</label>
            <textarea id="rq-msg" name="message" rows={3} maxLength={1000} placeholder="What is the event? Anything they should know?" className={input} />
          </div>
          <button type="submit" disabled={pending} className="w-full rounded-lg bg-accent-600 px-4 py-2.5 font-semibold text-white hover:bg-accent-700 disabled:opacity-60">{pending ? "Sending…" : "Send request"}</button>
          <p className="text-xs text-muted">Nothing is reserved until the venue confirms. You pay the venue directly.</p>
        </form>
      )}
    </div>
  );
}
