import type { Metadata } from "next";
import Link from "next/link";
import { ResetForm } from "@/components/forms";

export const metadata: Metadata = { title: "Choose a new password", robots: { index: false } };

export default async function Reset({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const token = (await searchParams).token ?? "";
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-3xl font-bold text-brand-800">Choose a new password</h1>
      <div className="mt-6 rounded-2xl border border-line bg-white p-6">
        {token ? <ResetForm token={token} /> : <p className="text-sm text-muted">This link is incomplete. <Link href="/forgot" className="text-accent-700 hover:underline">Ask for a new one</Link>.</p>}
      </div>
    </div>
  );
}
