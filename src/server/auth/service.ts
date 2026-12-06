import "server-only";
import { z } from "zod";
import { callFn } from "@/server/db";
import { getSiteEnv } from "@/server/env";
import { trySendEmail } from "@/server/email";
import { passwordResetEmail, verificationEmail } from "@/server/email/templates";
import { hashPassword, hashToken, newOpaqueToken, passwordSchema, verifyAgainstDummy, verifyPassword } from "@/server/security";

export class AuthError extends Error {
  constructor(public code: string, message: string, public fieldErrors?: Record<string, string>) {
    super(message);
  }
}

const HOUR = 3_600_000;
export const emailField = z.string().trim().toLowerCase().min(1, "Enter your email").email("Enter a valid email address").max(254);
export const signUpSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your name").max(120),
  email: emailField,
  phone: z.string().trim().max(30).optional().transform((v) => v || null),
  password: passwordSchema,
});
export const signInSchema = z.object({ email: emailField, password: z.string().min(1, "Enter your password").max(200) });

/** Fixed-window limiter backed by the database, so every server instance shares one count. */
export async function limit(key: string, max: number, windowSeconds: number): Promise<void> {
  const r = await callFn<{ allowed: boolean; retryAfterSeconds: number }>("mp_rate_hit($1, $2, $3)", [key, max, windowSeconds]);
  if (!r.allowed) throw new AuthError("RATE_LIMITED", `Too many attempts. Please wait ${Math.max(1, Math.ceil(r.retryAfterSeconds / 60))} minute(s) and try again.`);
}

async function sendVerification(userId: string, email: string, name: string) {
  const token = newOpaqueToken();
  await callFn("mp_token_issue($1::uuid, 'email_verification', $2, $3::timestamptz)", [userId, hashToken(token), new Date(Date.now() + 24 * HOUR).toISOString()]);
  return trySendEmail(verificationEmail(email, name, `${getSiteEnv().APP_URL}/verify?token=${token}`));
}

/**
 * Creates an account and emails a confirmation link. The reply is the same whether or not the email already had an account,
 * so this can't be used to find out who is registered. Someone who already has an account (on Spacity too) simply signs in.
 */
export async function signUp(raw: unknown, ip: string): Promise<void> {
  const parsed = signUpSchema.safeParse(raw);
  if (!parsed.success) {
    const f: Record<string, string> = {};
    for (const i of parsed.error.issues) f[String(i.path[0])] ??= i.message;
    throw new AuthError("VALIDATION", "Please fix the highlighted fields.", f);
  }
  const d = parsed.data;
  await limit(`signup:ip:${ip}`, 10, HOUR / 1000);
  await limit(`signup:email:${d.email}`, 3, HOUR / 1000);
  const hash = await hashPassword(d.password);
  try {
    const id = await callFn<string>("mp_register($1, $2, $3, $4)", [d.email, d.fullName, d.phone, hash]);
    await sendVerification(id, d.email, d.fullName);
  } catch (e) {
    if (!String((e as Error).message).includes("mp_email_taken")) throw e;
  }
}

export type SignInResult = { userId: string } | { unverified: true };
export async function signIn(raw: unknown, ip: string): Promise<SignInResult> {
  const parsed = signInSchema.safeParse(raw);
  if (!parsed.success) throw new AuthError("VALIDATION", "Enter your email and password.");
  const { email, password } = parsed.data;
  await limit(`signin:ip:${ip}`, 30, 900);
  await limit(`signin:email:${email}`, 8, 900);
  const u = await callFn<{ id: string; name: string; passwordHash: string; status: string; verified: boolean } | null>("mp_user_for_email($1)", [email]);
  const ok = u ? await verifyPassword(password, u.passwordHash) : await verifyAgainstDummy(password);
  if (!u || !ok || u.status !== "active") throw new AuthError("INVALID", "That email and password don't match.");
  if (!u.verified) {
    // They proved they know the password, so it is safe to send a fresh link to the address on the account.
    await limit(`verify:email:${email}`, 3, HOUR / 1000);
    await sendVerification(u.id, email, u.name);
    return { unverified: true };
  }
  return { userId: u.id };
}

export async function confirmEmail(token: string): Promise<string | null> {
  if (token.length < 20 || token.length > 100) return null;
  return callFn<string | null>("mp_verify_email($1)", [hashToken(token)]);
}

/** Always looks the same to the caller. A reset email goes out only when there is an active account. */
export async function forgotPassword(emailRaw: string, ip: string): Promise<void> {
  const e = emailField.safeParse(emailRaw);
  if (!e.success) throw new AuthError("VALIDATION", "Enter a valid email address.", { email: "Enter a valid email address" });
  await limit(`forgot:ip:${ip}`, 10, HOUR / 1000);
  await limit(`forgot:email:${e.data}`, 3, HOUR / 1000);
  const u = await callFn<{ id: string; name: string; status: string } | null>("mp_user_for_email($1)", [e.data]);
  if (!u || u.status !== "active") return;
  const token = newOpaqueToken();
  await callFn("mp_token_issue($1::uuid, 'password_reset', $2, $3::timestamptz)", [u.id, hashToken(token), new Date(Date.now() + HOUR).toISOString()]);
  await trySendEmail(passwordResetEmail(e.data, u.name, `${getSiteEnv().APP_URL}/reset?token=${token}`));
}

export async function resetPassword(token: string, password: string): Promise<boolean> {
  const p = passwordSchema.safeParse(password);
  if (!p.success) throw new AuthError("VALIDATION", p.error.issues[0]!.message, { password: p.error.issues[0]!.message });
  if (token.length < 20 || token.length > 100) return false;
  const id = await callFn<string | null>("mp_reset_password($1, $2)", [hashToken(token), await hashPassword(p.data)]);
  return id !== null;
}

export async function updateProfile(userId: string, fullName: string, phone: string): Promise<void> {
  const name = z.string().trim().min(2, "Enter your name").max(120).safeParse(fullName);
  if (!name.success) throw new AuthError("VALIDATION", name.error.issues[0]!.message, { fullName: name.error.issues[0]!.message });
  await callFn("mp_update_profile($1::uuid, $2, $3)", [userId, name.data, phone.trim().slice(0, 30)]);
}
