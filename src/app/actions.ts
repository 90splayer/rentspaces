"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { AuthError, confirmEmail, forgotPassword, resetPassword, signIn, signUp, updateProfile } from "@/server/auth/service";
import { endSession, getCurrentUser, startSession } from "@/server/auth/session";
import { cancelRequest, sendRequest, type SentRequest } from "@/server/marketplace/requests";
import { MarketplaceError } from "@/server/marketplace/service";
import { safeNext } from "@/lib/next-url";

export interface FormState {
  error?: string;
  info?: string;
  fieldErrors?: Record<string, string>;
  sent?: SentRequest;
}

const str = (fd: FormData, k: string) => (typeof fd.get(k) === "string" ? (fd.get(k) as string) : "");
async function ip() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

function fail(e: unknown): FormState {
  if (e instanceof AuthError || e instanceof MarketplaceError) return { error: e.message, fieldErrors: e.fieldErrors };
  console.error("[action]", e instanceof Error ? e.message : e);
  return { error: "Something went wrong. Please try again." };
}

export async function signUpAction(_: FormState, fd: FormData): Promise<FormState> {
  try {
    await signUp({ fullName: str(fd, "fullName"), email: str(fd, "email"), phone: str(fd, "phone"), password: str(fd, "password") }, await ip());
    return { info: "Check your inbox. We sent a link to confirm your email. If you already have an account, just sign in." };
  } catch (e) {
    return fail(e);
  }
}

export async function signInAction(_: FormState, fd: FormData): Promise<FormState> {
  let userId: string;
  try {
    const r = await signIn({ email: str(fd, "email"), password: str(fd, "password") }, await ip());
    if ("unverified" in r) return { info: "Please confirm your email first. We just sent you a fresh link." };
    userId = r.userId;
    await startSession(userId);
  } catch (e) {
    return fail(e);
  }
  redirect(safeNext(str(fd, "next")));
}

export async function signOutAction(): Promise<void> {
  await endSession();
  redirect("/");
}

export async function confirmEmailAction(_: FormState, fd: FormData): Promise<FormState> {
  let id: string | null;
  try {
    id = await confirmEmail(str(fd, "token"));
    if (id) await startSession(id);
  } catch (e) {
    return fail(e);
  }
  if (!id) return { error: "This link has expired or was already used. Sign in and we will send a new one." };
  redirect("/account?welcome=1");
}

export async function forgotAction(_: FormState, fd: FormData): Promise<FormState> {
  try {
    await forgotPassword(str(fd, "email"), await ip());
    return { info: "If there is an account for that email, we have sent a link to choose a new password." };
  } catch (e) {
    return fail(e);
  }
}

export async function resetAction(_: FormState, fd: FormData): Promise<FormState> {
  let ok: boolean;
  try {
    ok = await resetPassword(str(fd, "token"), str(fd, "password"));
  } catch (e) {
    return fail(e);
  }
  if (!ok) return { error: "This link has expired or was already used. Ask for a new one." };
  redirect("/signin?reset=1");
}

export async function requestAction(_: FormState, fd: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) return { error: "Please sign in to send your request." };
  try {
    const sent = await sendRequest(user, { spaceId: str(fd, "spaceId"), date: str(fd, "date"), startTime: str(fd, "startTime"), durationMinutes: str(fd, "durationMinutes"), phone: str(fd, "phone"), guests: str(fd, "guests"), message: str(fd, "message") });
    revalidatePath("/account");
    return { sent };
  } catch (e) {
    return fail(e);
  }
}

export async function cancelRequestAction(_: FormState, fd: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) return { error: "Please sign in again." };
  try {
    await cancelRequest(user, str(fd, "requestId"));
    revalidatePath("/account");
    return { info: "Request cancelled." };
  } catch (e) {
    return fail(e);
  }
}

export async function profileAction(_: FormState, fd: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) return { error: "Please sign in again." };
  try {
    await updateProfile(user.id, str(fd, "fullName"), str(fd, "phone"));
    revalidatePath("/account");
    return { info: "Saved." };
  } catch (e) {
    return fail(e);
  }
}
