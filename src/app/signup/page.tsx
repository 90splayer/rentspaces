import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SignUpForm } from "@/components/forms";
import { getCurrentUser } from "@/server/auth/session";
import { safeNext } from "@/lib/next-url";

export const metadata: Metadata = { title: "Create an account", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function SignUp({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const next = safeNext(sp.next);
  if (await getCurrentUser()) redirect(next);
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-3xl font-bold text-brand-800">Create your account</h1>
      <p className="mt-1 text-sm text-muted">Send booking requests and follow their answers in one place.</p>
      <div className="mt-6 rounded-2xl border border-line bg-white p-6"><SignUpForm /></div>
      <p className="mt-4 text-center text-sm text-muted">Already have an account? <Link href={`/signin?next=${encodeURIComponent(next)}`} className="font-medium text-accent-700 hover:underline">Sign in</Link></p>
    </div>
  );
}
