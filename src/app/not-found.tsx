import Link from "next/link";
export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-sm font-semibold text-accent-700">404</p>
      <h1 className="mt-2 text-3xl font-bold text-brand-800">We couldn&apos;t find that page</h1>
      <p className="mt-2 text-muted">The space may have been taken down or the address is mistyped.</p>
      <Link href="/spaces" className="mt-6 inline-block rounded-lg bg-brand-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">Browse spaces</Link>
    </div>
  );
}
