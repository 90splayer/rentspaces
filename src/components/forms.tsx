"use client";
import Link from "next/link";
import { useActionState, type ReactNode } from "react";
import { cancelRequestAction, confirmEmailAction, forgotAction, profileAction, resetAction, signInAction, signOutAction, signUpAction, type FormState } from "@/app/actions";

const input = "mt-1 block w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent-500";
const label = "block text-sm font-medium text-brand-700";
const initial: FormState = {};

export function Notice({ state }: { state: FormState }) {
  if (state.error) return <p role="alert" className="rounded-lg border border-danger/30 bg-red-50 px-3 py-2 text-sm text-danger">{state.error}</p>;
  if (state.info) return <p role="status" className="rounded-lg border border-ok/30 bg-ok-soft px-3 py-2 text-sm text-ok">{state.info}</p>;
  return null;
}

export function Field({ name, label: text, type = "text", state, autoComplete, defaultValue, required = true, hint, maxLength }: { name: string; label: string; type?: string; state: FormState; autoComplete?: string; defaultValue?: string; required?: boolean; hint?: string; maxLength?: number }) {
  const err = state.fieldErrors?.[name];
  return (
    <div>
      <label htmlFor={`f-${name}`} className={label}>{text}</label>
      <input id={`f-${name}`} name={name} type={type} autoComplete={autoComplete} defaultValue={defaultValue} required={required} maxLength={maxLength} aria-invalid={!!err} aria-describedby={err ? `e-${name}` : hint ? `h-${name}` : undefined} className={input} />
      {err ? <p id={`e-${name}`} className="mt-1 text-xs text-danger">{err}</p> : hint ? <p id={`h-${name}`} className="mt-1 text-xs text-muted">{hint}</p> : null}
    </div>
  );
}

export function Submit({ pending, children }: { pending: boolean; children: ReactNode }) {
  return <button type="submit" disabled={pending} className="w-full rounded-lg bg-accent-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-700 disabled:opacity-60">{pending ? "Please wait…" : children}</button>;
}

export function SignInForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(signInAction, initial);
  return (
    <form action={action} className="space-y-4">
      <Notice state={state} />
      <input type="hidden" name="next" value={next} />
      <Field name="email" label="Email" type="email" autoComplete="email" state={state} />
      <Field name="password" label="Password" type="password" autoComplete="current-password" state={state} />
      <Submit pending={pending}>Sign in</Submit>
      <p className="text-center text-sm"><Link href="/forgot" className="text-accent-700 hover:underline">Forgot your password?</Link></p>
    </form>
  );
}

export function SignUpForm() {
  const [state, action, pending] = useActionState(signUpAction, initial);
  if (state.info) return <Notice state={state} />;
  return (
    <form action={action} className="space-y-4">
      <Notice state={state} />
      <Field name="fullName" label="Full name" autoComplete="name" state={state} maxLength={120} />
      <Field name="email" label="Email" type="email" autoComplete="email" state={state} />
      <Field name="phone" label="Phone (optional)" type="tel" autoComplete="tel" state={state} required={false} hint="Venues call this number about your request." />
      <Field name="password" label="Password" type="password" autoComplete="new-password" state={state} hint="At least 10 characters, with a letter and a number." />
      <Submit pending={pending}>Create account</Submit>
    </form>
  );
}

export function ForgotForm() {
  const [state, action, pending] = useActionState(forgotAction, initial);
  if (state.info) return <Notice state={state} />;
  return (
    <form action={action} className="space-y-4">
      <Notice state={state} />
      <Field name="email" label="Email" type="email" autoComplete="email" state={state} />
      <Submit pending={pending}>Send reset link</Submit>
    </form>
  );
}

export function ResetForm({ token }: { token: string }) {
  const [state, action, pending] = useActionState(resetAction, initial);
  return (
    <form action={action} className="space-y-4">
      <Notice state={state} />
      <input type="hidden" name="token" value={token} />
      <Field name="password" label="New password" type="password" autoComplete="new-password" state={state} hint="At least 10 characters, with a letter and a number." />
      <Submit pending={pending}>Save new password</Submit>
    </form>
  );
}

/** The link in the email only opens this page; the click on the button is what confirms, so mail scanners can't use the link up. */
export function ConfirmEmailForm({ token }: { token: string }) {
  const [state, action, pending] = useActionState(confirmEmailAction, initial);
  return (
    <form action={action} className="space-y-4">
      <Notice state={state} />
      <input type="hidden" name="token" value={token} />
      <Submit pending={pending}>Confirm my email</Submit>
    </form>
  );
}

export function SignOutButton() {
  return <form action={signOutAction}><button type="submit" className="rounded-lg px-3 py-2 text-sm font-medium text-brand-700 hover:bg-brand-100">Sign out</button></form>;
}

export function ProfileForm({ fullName, phone }: { fullName: string; phone: string }) {
  const [state, action, pending] = useActionState(profileAction, initial);
  return (
    <form action={action} className="space-y-4">
      <Notice state={state} />
      <Field name="fullName" label="Full name" state={state} defaultValue={fullName} maxLength={120} />
      <Field name="phone" label="Phone" type="tel" state={state} defaultValue={phone} required={false} />
      <Submit pending={pending}>Save</Submit>
    </form>
  );
}

export function CancelRequestButton({ requestId }: { requestId: string }) {
  const [state, action, pending] = useActionState(cancelRequestAction, initial);
  return (
    <form action={action} className="mt-3">
      <input type="hidden" name="requestId" value={requestId} />
      <Notice state={state} />
      <button type="submit" disabled={pending} className="mt-2 rounded-lg border border-line bg-white px-3 py-1.5 text-sm font-medium text-brand-700 hover:bg-brand-50 disabled:opacity-60">{pending ? "Cancelling…" : "Cancel this request"}</button>
    </form>
  );
}
