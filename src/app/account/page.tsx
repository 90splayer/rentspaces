import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ProfileForm, SignOutButton } from "@/components/forms";
import { RequestItem } from "@/components/RequestItem";
import { getCurrentUser } from "@/server/auth/session";
import { myRequests } from "@/server/marketplace/requests";
import { describeStatus } from "@/lib/request-status";

export const metadata: Metadata = { title: "My requests", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Account({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const user = await getCurrentUser();
  if (!user) redirect("/signin?next=/account");
  const sp = await searchParams;
  const requests = await myRequests(user);
  const active = requests.filter((r) => describeStatus(r).active);
  const history = requests.filter((r) => !describeStatus(r).active);
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {sp.welcome && <p role="status" className="mb-6 rounded-lg border border-ok/30 bg-ok-soft px-4 py-3 text-sm text-ok">Your email is confirmed. Welcome to Rent Spaces, {user.fullName.split(" ")[0]}.</p>}
      <h1 className="text-3xl font-bold tracking-tight text-brand-800">My requests</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-8">
          {requests.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-brand-200 bg-white p-10 text-center">
              <p className="text-lg font-semibold text-brand-800">No requests yet</p>
              <p className="mt-1 text-sm text-muted">Find a space, pick a time and send a request. Your answers will show up here.</p>
              <Link href="/spaces" className="mt-4 inline-block rounded-lg bg-brand-800 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">Browse spaces</Link>
            </div>
          ) : (
            <>
              {active.length > 0 && <section><h2 className="mb-3 text-lg font-semibold text-brand-800">Coming up</h2><div className="space-y-4">{active.map((r) => <RequestItem key={r.id} r={r} />)}</div></section>}
              {history.length > 0 && <section><h2 className="mb-3 text-lg font-semibold text-brand-800">Earlier</h2><div className="space-y-4">{history.map((r) => <RequestItem key={r.id} r={r} />)}</div></section>}
            </>
          )}
        </div>
        <aside className="h-fit rounded-2xl border border-line bg-white p-5" aria-label="Your details">
          <h2 className="text-lg font-semibold text-brand-800">Your details</h2>
          <p className="mt-1 text-sm text-muted">{user.email}</p>
          <div className="mt-4"><ProfileForm fullName={user.fullName} phone={user.phone ?? ""} /></div>
          <div className="mt-4 border-t border-line pt-3 sm:hidden"><SignOutButton /></div>
        </aside>
      </div>
    </div>
  );
}
