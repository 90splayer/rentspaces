import Link from "next/link";
import { getSiteEnv } from "@/server/env";
import { getCurrentUser } from "@/server/auth/session";
import { SignOutButton } from "./forms";

export function Logo({ light = false, className = "h-11" }: { light?: boolean; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- a small static brand image
  return <img src={light ? "/logo-white.png" : "/logo.png"} alt="Rent Spaces" className={`${className} w-auto`} />;
}

export async function SiteHeader() {
  const user = await getCurrentUser();
  const spacity = getSiteEnv().SPACITY_URL;
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" aria-label="Rent Spaces home" className="shrink-0"><Logo /></Link>
        <nav aria-label="Main" className="flex items-center gap-1 text-sm font-medium sm:gap-3">
          <Link href="/spaces" className="whitespace-nowrap rounded-lg px-2 py-2 text-brand-700 hover:bg-brand-100 sm:px-3">Browse</Link>
          <Link href="/#how" className="hidden rounded-lg px-3 py-2 text-brand-700 hover:bg-brand-100 sm:block">How it works</Link>
          {user ? (
            <>
              <Link href="/account" className="whitespace-nowrap rounded-lg px-2 py-2 text-brand-700 hover:bg-brand-100 sm:px-3">My requests</Link>
              <span className="hidden sm:block"><SignOutButton /></span>
            </>
          ) : (
            <Link href="/signin" className="whitespace-nowrap rounded-lg px-2 py-2 text-brand-700 hover:bg-brand-100 sm:px-3">Sign in</Link>
          )}
          <a href={`${spacity}/register`} className={`whitespace-nowrap rounded-lg bg-brand-800 px-3 py-2 text-white hover:bg-brand-700 sm:px-3.5 ${user ? "hidden sm:block" : ""}`}>List your space</a>
        </nav>
      </div>
    </header>
  );
}
