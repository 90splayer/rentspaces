import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const base = process.env.APP_URL || "https://rentspaces.app";
export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: { default: "Rent Spaces — Find the right space. Book by the hour.", template: "%s · Rent Spaces" },
  description: "Find meeting rooms, boardrooms, event halls, studios and desks in Lagos and book them by the hour, straight from the venue.",
  openGraph: { siteName: "Rent Spaces", type: "website", locale: "en_NG" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#141c33" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow">Skip to content</a>
        <SiteHeader />
        <main id="main" className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
