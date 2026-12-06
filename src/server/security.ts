import "server-only";
import bcrypt from "bcrypt";
import { createHash, randomBytes } from "node:crypto";
import { z } from "zod";
import { getEnv } from "@/server/env";

/** Same rule as Spacity, since it is the same account: 10–72 bytes with a letter and a number. */
export const passwordSchema = z
  .string()
  .min(10, "Password must be at least 10 characters")
  .refine((v) => Buffer.byteLength(v, "utf8") <= 72, "Password is too long (max 72 bytes)")
  .refine((v) => /[A-Za-z]/.test(v) && /[0-9]/.test(v), "Password must include a letter and a number");

export const hashPassword = (plain: string) => bcrypt.hash(plain, getEnv().BCRYPT_ROUNDS);
export const verifyPassword = (plain: string, hash: string) => bcrypt.compare(plain, hash);

let dummy: Promise<string> | undefined;
/** Spends the same time as a real check so an unknown email can't be told apart by how long the reply takes. */
export async function verifyAgainstDummy(plain: string): Promise<false> {
  dummy ??= bcrypt.hash("rentspaces-timing-equaliser", getEnv().BCRYPT_ROUNDS);
  await bcrypt.compare(plain, await dummy);
  return false;
}

export const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");
export const newOpaqueToken = () => randomBytes(32).toString("base64url");
const REF = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export function newRequestReference(): string {
  const b = randomBytes(8);
  let s = "";
  for (let i = 0; i < 8; i++) s += REF[b[i]! % REF.length];
  return `RQ-${s}`;
}
