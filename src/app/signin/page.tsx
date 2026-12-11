import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SignInForm } from "@/components/forms";
import { getCurrentUser } from "@/server/auth/session";
import { safeNext } from "@/lib/next-url";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function SignIn({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const next = safeNext(sp.next);
  if (await getCurrentUser()) redirect(next);
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-3xl font-bold text-brand-800">Sign in</h1>
      <p className="mt-1 text-sm text-muted">Use the same account you have on Spacity, if you have one.</p>
      {sp.reset && <p role="status" className="mt-4 rounded-lg border border-ok/30 bg-ok-soft px-3 py-2 text-sm text-ok">Your password was changed. Sign in with the new one.</p>}
      <div className="mt-6 rounded-2xl border border-line bg-white p-6"><SignInForm next={next} /></div>
      <p className="mt-4 text-center text-sm text-muted">New to Rent Spaces? <Link href={`/signup?next=${encodeURIComponent(next)}`} className="font-medium text-accent-700 hover:underline">Create an account</Link></p>
    </div>
  );
}
