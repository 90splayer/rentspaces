import Link from "next/link";
import { getSiteEnv } from "@/server/env";
import { CONTACT, instagramUrl, whatsappUrl } from "@/lib/contact";
import { Logo } from "./SiteHeader";

export function SiteFooter() {
  const spacity = getSiteEnv().SPACITY_URL;
  const link = "rounded px-1 py-0.5 text-brand-100 hover:text-white";
  return (
    <footer className="bg-brand-900 text-brand-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
        <div>
          <Logo light className="h-16" />
          <p className="mt-3 max-w-xs text-sm text-brand-200">Find the right space. Book by the hour. Real venues in Lagos, with their own live availability.</p>
        </div>
        <nav aria-label="Explore" className="text-sm">
          <p className="font-semibold text-white">Explore</p>
          <ul className="mt-3 space-y-1">
            <li><Link className={link} href="/spaces">Browse spaces</Link></li>
            <li><a className={link} href={`${spacity}/register`}>List your space</a></li>
            <li><a className={link} href={`${spacity}/terms`}>Terms</a></li>
            <li><a className={link} href={`${spacity}/privacy`}>Privacy</a></li>
          </ul>
        </nav>
        <div className="text-sm">
          <p className="font-semibold text-white">Contact</p>
          <ul className="mt-3 space-y-1">
            <li><a className={link} href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li><a className={link} href={whatsappUrl()} rel="noopener noreferrer" target="_blank">WhatsApp {CONTACT.whatsappDisplay}</a></li>
            <li><a className={link} href={instagramUrl} rel="noopener noreferrer" target="_blank">Instagram @{CONTACT.instagramHandle}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-brand-800 py-4 text-center text-xs text-brand-200">© {new Date().getFullYear()} Rent Spaces. All rights reserved.</div>
    </footer>
  );
}
