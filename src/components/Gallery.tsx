"use client";
import { useState } from "react";

export function Gallery({ images, name }: { images: { large: string; thumb: string }[]; name: string }) {
  const [i, setI] = useState(0);
  if (images.length === 0) return <div className="grid aspect-[16/10] place-items-center rounded-2xl bg-brand-100 text-sm text-muted">No photos yet</div>;
  const cur = images[Math.min(i, images.length - 1)]!;
  return (
    <div>
      <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-brand-100">
        {/* eslint-disable-next-line @next/next/no-img-element -- Cloudinary serves a right-sized image */}
        <img src={cur.large} alt={`${name}, photo ${i + 1} of ${images.length}`} className="h-full w-full object-cover" />
      </div>
      {images.length > 1 && (
        <ul className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Photos">
          {images.map((im, n) => (
            <li key={im.thumb + n} className="shrink-0">
              <button type="button" onClick={() => setI(n)} aria-label={`Show photo ${n + 1}`} aria-current={n === i} className={`block h-16 w-24 overflow-hidden rounded-lg border-2 ${n === i ? "border-accent-500" : "border-transparent opacity-80 hover:opacity-100"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={im.thumb} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
