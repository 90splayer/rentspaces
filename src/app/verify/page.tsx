import type { Metadata } from "next";
import Link from "next/link";
import { ConfirmEmailForm } from "@/components/forms";

export const metadata: Metadata = { title: "Confirm your email", robots: { index: false } };

export default async function Verify({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const token = (await searchParams).token ?? "";
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-3xl font-bold text-brand-800">Confirm your email</h1>
      <div className="mt-6 rounded-2xl border border-line bg-white p-6">
        {token ? <><p className="mb-4 text-sm text-muted">One more click and your account is ready.</p><ConfirmEmailForm token={token} /></> : <p className="text-sm text-muted">This link is incomplete. <Link href="/signin" className="text-accent-700 hover:underline">Sign in</Link> and we will send a new one.</p>}
      </div>
    </div>
  );
}
