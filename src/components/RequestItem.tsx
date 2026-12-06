import { spacePath } from "@/lib/slug";
import Link from "next/link";
import type { MyRequest } from "@/server/marketplace/requests";
import { describeStatus } from "@/lib/request-status";
import { naira, typeLabel } from "@/lib/format";
import { CancelRequestButton } from "./forms";

const TONE = { wait: "bg-accent-50 text-accent-700 ring-accent-100", ok: "bg-ok-soft text-ok ring-ok/20", muted: "bg-brand-50 text-brand-600 ring-line", warn: "bg-red-50 text-danger ring-danger/20" } as const;

export function RequestItem({ r }: { r: MyRequest }) {
  const st = describeStatus(r);
  const balance = r.bookingTotalMinor != null ? Math.max(0, r.bookingTotalMinor - (r.bookingPaidMinor ?? 0)) : null;
  const confirmed = r.status === "converted" && (r.bookingStatus === "confirmed" || r.bookingStatus === "completed");
  return (
    <article className="rounded-2xl border border-line bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-brand-800">{r.live ? <Link href={spacePath(r.spaceId, r.spaceName)} className="hover:underline">{r.spaceName}</Link> : r.spaceName}</h3>
          <p className="text-sm text-muted">{r.businessName} · {typeLabel(r.spaceType)}{r.city ? ` · ${r.city}` : ""}</p>
        </div>
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${TONE[st.tone]}`}>{st.label}</span>
      </div>
      <p className="mt-3 text-sm font-medium text-brand-700">{r.when}</p>
      <dl className="mt-2 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
        <div><dt className="inline text-muted">Reference: </dt><dd className="inline">{r.reference}</dd></div>
        <div><dt className="inline text-muted">{confirmed ? "Price: " : "Indicative price: "}</dt><dd className="inline">{naira(r.bookingTotalMinor ?? r.quotedTotalMinor)}</dd></div>
        {r.guestCount && <div><dt className="inline text-muted">People: </dt><dd className="inline">{r.guestCount}</dd></div>}
        {confirmed && balance != null && <div><dt className="inline text-muted">Still to pay the venue: </dt><dd className="inline font-medium">{naira(balance)}</dd></div>}
      </dl>
      {r.message && <p className="mt-3 rounded-lg bg-surface px-3 py-2 text-sm text-brand-600">“{r.message}”</p>}
      {r.status === "declined" && r.declineReason && <p className="mt-3 text-sm text-muted">Message from the venue: {r.declineReason}</p>}
      {r.status === "new" && !r.past && <p className="mt-3 text-sm text-muted">Nothing is reserved until the venue confirms. We will email you when they answer.</p>}
      {confirmed && (
        <div className="mt-3 rounded-xl bg-ok-soft p-3 text-sm">
          <p className="font-medium text-ok">Your booking is confirmed. Pay the venue directly.</p>
          {r.address && <p className="mt-1 text-brand-700">{r.address}{r.city ? `, ${r.city}` : ""}</p>}
          {(r.contactPhone || r.contactEmail) && <p className="mt-1 text-brand-700">Contact: {[r.contactPhone && <a key="p" className="font-medium text-accent-700 hover:underline" href={`tel:${r.contactPhone.replace(/\s/g, "")}`}>{r.contactPhone}</a>, r.contactEmail && <a key="e" className="font-medium text-accent-700 hover:underline" href={`mailto:${r.contactEmail}`}>{r.contactEmail}</a>].filter(Boolean).flatMap((x, i) => (i ? [" · ", x] : [x]))}</p>}
        </div>
      )}
      {r.status === "new" && !r.past && <CancelRequestButton requestId={r.id} />}
    </article>
  );
}
