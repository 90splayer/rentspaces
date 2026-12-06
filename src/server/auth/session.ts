import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { callFn } from "@/server/db";
import { getEnv } from "@/server/env";
import { hashToken, newOpaqueToken } from "@/server/security";

const DAY = 86_400_000;
export interface Renter {
  id: string;
  email: string;
  fullName: string;
  phone: string | null;
}

export const cookieName = () => (getEnv().NODE_ENV === "production" ? "__Host-rentspaces_session" : "rentspaces_session");

/** Starts a session for a verified person and sets the cookie. Only the token's hash is stored. */
export async function startSession(userId: string): Promise<void> {
  const env = getEnv();
  const token = newOpaqueToken();
  const expires = new Date(Date.now() + env.SESSION_TTL_DAYS * DAY);
  await callFn("mp_session_create($1::uuid, $2, $3::timestamptz)", [userId, hashToken(token), expires.toISOString()]);
  (await cookies()).set(cookieName(), token, { httpOnly: true, secure: env.NODE_ENV === "production", sameSite: "lax", path: "/", expires });
}

export async function endSession(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(cookieName())?.value;
  if (token) await callFn("mp_session_revoke($1)", [hashToken(token)]);
  jar.delete(cookieName());
}

/** The signed-in renter for this request, or null. Looked up once per request. */
export const getCurrentUser = cache(async (): Promise<Renter | null> => {
  const token = (await cookies()).get(cookieName())?.value;
  if (!token || token.length < 20 || token.length > 100) return null;
  try {
    return await callFn<Renter | null>("mp_session_user($1, $2)", [hashToken(token), getEnv().SESSION_IDLE_DAYS]);
  } catch (e) {
    console.error("[session] lookup failed", e instanceof Error ? e.message : e);
    return null;
  }
});
