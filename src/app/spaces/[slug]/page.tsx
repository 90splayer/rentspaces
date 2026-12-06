import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import { cache } from "react";
import { AvailabilityPicker } from "@/components/AvailabilityPicker";
import { Gallery } from "@/components/Gallery";
import { JsonLd } from "@/components/JsonLd";
import { getSiteEnv } from "@/server/env";
import { getSpace } from "@/server/marketplace/service";
import { spaceJsonLd } from "@/server/marketplace/seo";
import { citySlug, idFromSegment, spacePath } from "@/lib/slug";
import { getCurrentUser } from "@/server/auth/session";
import { clock, durationLabel, naira, typeLabel, WEEKDAYS } from "@/lib/format";

export const dynamic = "force-dynamic";
const load = cache(async (segment: string) => {
  const id = idFromSegment(segment);
  return id ? getSpace(id) : null;
});

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = await load((await params).slug);
  if (!s) return { title: "Space not found", robots: { index: false } };
  const place = [s.city, s.state].filter(Boolean).join(", ");
  const description = (s.shortDescription || s.description || `${typeLabel(s.spaceType)} for up to ${s.capacity} people`).slice(0, 160);
  return {
    title: `${s.name}${place ? `, ${place}` : ""}`,
    description,
    alternates: { canonical: spacePath(s.id, s.name) },
    openGraph: { title: s.name, description, url: spacePath(s.id, s.name), type: "website", images: s.images[0] ? [s.images[0].large] : undefined },
  };
}

function hoursSummary(weekly: { weekday: number; startMinute: number; endMinute: number }[]) {
  const byDay = new Map<number, string[]>();
  for (const w of weekly) byDay.set(w.weekday, [...(byDay.get(w.weekday) ?? []), `${clock(w.startMinute)} – ${clock(w.endMinute === 1440 ? 1439 : w.endMinute)}`]);
  return WEEKDAYS.map((d, i) => ({ day: d, hours: byDay.get(i + 1)?.join(", ") ?? null }));
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-6"><h2 className="text-lg font-semibold text-brand-800">{title}</h2><div className="mt-3 text-sm leading-relaxed text-brand-600">{children}</div></section>
  );
}

export default async function SpacePage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | undefined>> }) {
  const segment = (await params).slug;
  const s = await load(segment);
  if (!s) notFound();
  const [user, sp] = await Promise.all([getCurrentUser(), searchParams]);
  // Old or hand-typed addresses (bare id, stale name) go to the one canonical address, keeping any chosen date and time.
  const canonical = spacePath(s.id, s.name);
  if (decodeURIComponent(segment) !== canonical.slice("/spaces/".length)) {
    const qs = new URLSearchParams(Object.entries(sp).filter((e): e is [string, string] => typeof e[1] === "string")).toString();
    permanentRedirect(qs ? `${canonical}?${qs}` : canonical);
  }
  const place = [s.address, s.city, s.state && s.state !== s.city ? s.state : null].filter(Boolean).join(", ");
  const hours = hoursSummary(s.weekly);
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <JsonLd data={spaceJsonLd(getSiteEnv().APP_URL, s)} />
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
        <Link href="/spaces" className="hover:text-brand-800 hover:underline">All spaces</Link>
        {s.city && citySlug(s.city) && <><span aria-hidden>/</span><Link href={`/spaces/in/${citySlug(s.city)}`} className="hover:text-brand-800 hover:underline">{s.city}</Link></>}
      </nav>
      <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_24rem]">
        <div>
          <Gallery images={s.images} name={s.name} />
          <div className="mt-6">
            <p className="text-sm font-semibold text-accent-700">{typeLabel(s.spaceType)}</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-brand-800 sm:text-4xl">{s.name}</h1>
            <p className="mt-2 text-muted">{s.business.name}{place ? ` · ${place}` : ""}</p>
            <ul className="mt-4 flex flex-wrap gap-2 text-sm">
              <li className="rounded-full bg-white px-3 py-1.5 ring-1 ring-line">Up to <b>{s.capacity}</b> people</li>
              <li className="rounded-full bg-white px-3 py-1.5 ring-1 ring-line">From <b>{durationLabel(s.minimumDurationMinutes)}</b></li>
              {s.maximumDurationMinutes && <li className="rounded-full bg-white px-3 py-1.5 ring-1 ring-line">Up to <b>{durationLabel(s.maximumDurationMinutes)}</b></li>}
            </ul>
          </div>
          <div className="mt-6">
            {(s.description || s.shortDescription) && <Block title="About this space"><p className="whitespace-pre-line">{s.description || s.shortDescription}</p></Block>}
            {s.amenities.length > 0 && (
              <Block title="What's included"><ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">{s.amenities.map((a) => <li key={a} className="flex items-center gap-2"><span aria-hidden className="text-ok">✓</span>{a}</li>)}</ul></Block>
            )}
            {s.priceOptions.length > 0 && (
              <Block title="Packages"><ul className="divide-y divide-line rounded-xl border border-line bg-white">{s.priceOptions.map((o) => <li key={o.label + o.durationMinutes} className="flex items-center justify-between px-4 py-3"><span>{o.label} <span className="text-muted">· {durationLabel(o.durationMinutes)}</span></span><b className="text-brand-800">{naira(o.priceMinor)}</b></li>)}</ul></Block>
            )}
            <Block title="Opening hours"><dl className="grid max-w-sm grid-cols-[7rem_1fr] gap-y-1">{hours.map((h) => <div key={h.day} className="contents"><dt className="text-muted">{h.day}</dt><dd className={h.hours ? "font-medium text-brand-800" : "text-muted"}>{h.hours ?? "Closed"}</dd></div>)}</dl></Block>
            {s.rules && <Block title="House rules"><p className="whitespace-pre-line">{s.rules}</p></Block>}
            {s.cancellationPolicy && <Block title="Cancellation"><p className="whitespace-pre-line">{s.cancellationPolicy}</p></Block>}
            {s.accessibilityInfo && <Block title="Accessibility"><p className="whitespace-pre-line">{s.accessibilityInfo}</p></Block>}
            <Block title="About the venue"><p className="font-medium text-brand-800">{s.business.name}</p>{s.business.description && <p className="mt-1 whitespace-pre-line">{s.business.description}</p>}</Block>
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="Check availability">
          <div className="rounded-2xl border border-line bg-white p-5 shadow-sm">
            <p><span className="text-2xl font-bold text-brand-800">{naira(s.hourlyPriceMinor)}</span><span className="text-muted"> /hour</span></p>
            <p className="mt-0.5 text-xs text-muted">You pay the venue directly. No booking fee.</p>
            <div className="mt-5 border-t border-line pt-5">
              <h2 className="mb-3 text-sm font-semibold text-brand-800">Check availability</h2>
              <AvailabilityPicker spaceId={s.id} today={s.today} maxDate={s.maxDate} durations={s.durations} capacity={s.capacity} user={user ? { fullName: user.fullName, phone: user.phone } : null} initial={{ date: sp.date, len: Number(sp.len) || undefined, start: /^\d{2}:\d{2}$/.test(sp.start ?? "") ? sp.start : undefined }} />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
