import { spacePath } from "@/lib/slug";
import Link from "next/link";
import type { SpaceCard as Card } from "@/server/marketplace/service";
import { naira, typeLabel } from "@/lib/format";

export function SpaceCardView({ s, priority = false }: { s: Card; priority?: boolean }) {
  const place = [s.city, s.state && s.state !== s.city ? s.state : null].filter(Boolean).join(", ");
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-900/10">
      <div className="relative aspect-[16/11] bg-brand-100">
        {s.images[0] ? (
          // eslint-disable-next-line @next/next/no-img-element -- Cloudinary already serves a right-sized, optimised image
          <img src={s.images[0]} alt="" loading={priority ? "eager" : "lazy"} className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full place-items-center text-sm text-muted">No photo</div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-brand-700">{typeLabel(s.spaceType)}</span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-semibold text-brand-800">
          <Link href={spacePath(s.id, s.name)} className="after:absolute after:inset-0 after:content-[''] focus-visible:after:rounded-2xl">{s.name}</Link>
        </h3>
        <p className="mt-0.5 text-sm text-muted">{s.businessName}{place ? ` · ${place}` : ""}</p>
        {s.shortDescription && <p className="mt-2 line-clamp-2 text-sm text-brand-600">{s.shortDescription}</p>}
        {s.amenities.length > 0 && <p className="mt-2 line-clamp-1 text-xs text-muted">{s.amenities.join(" · ")}</p>}
        <div className="mt-auto flex items-end justify-between pt-4">
          <p className="text-sm text-muted">Up to <span className="font-semibold text-brand-700">{s.capacity}</span> people</p>
          <p className="text-right"><span className="text-lg font-bold text-brand-800">{naira(s.hourlyPriceMinor)}</span><span className="text-sm text-muted"> /hour</span></p>
        </div>
      </div>
    </article>
  );
}
