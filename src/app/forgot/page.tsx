import type { Metadata } from "next";
import Link from "next/link";
import { ForgotForm } from "@/components/forms";

export const metadata: Metadata = { title: "Forgot password", robots: { index: false } };

export default function Forgot() {
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-3xl font-bold text-brand-800">Forgot your password?</h1>
      <p className="mt-1 text-sm text-muted">Enter your email and we will send you a link.</p>
      <div className="mt-6 rounded-2xl border border-line bg-white p-6"><ForgotForm /></div>
      <p className="mt-4 text-center text-sm"><Link href="/signin" className="text-accent-700 hover:underline">Back to sign in</Link></p>
    </div>
  );
}
