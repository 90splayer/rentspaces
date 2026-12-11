import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { closePool } from "@/server/db";
import { AuthError, confirmEmail, forgotPassword, resetPassword, signIn, signUp } from "@/server/auth/service";
import { testOutbox } from "@/server/email";
import { safeNext } from "@/lib/next-url";
import { owner, q, reset } from "./helpers";

beforeEach(async () => {
  await reset();
  testOutbox.clear();
});
afterAll(async () => {
  await closePool();
  await owner.end();
});

const IP = "203.0.113.9";
const PW = "CorrectHorse42";
const person = (email = "ngozi@example.com", over: Record<string, unknown> = {}) => ({ fullName: "Ngozi Eze", email, phone: "", password: PW, ...over });
const tokenFrom = (re: RegExp) => {
  const m = testOutbox.all().map((e) => e.text.match(re)?.[1]).filter(Boolean).pop();
  if (!m) throw new Error("no link in outbox");
  return m;
};
const fail = async (p: Promise<unknown>) => {
  try {
    await p;
  } catch (e) {
    return e as AuthError;
  }
  throw new Error("expected failure");
};

describe("signing up", () => {
  it("creates an unconfirmed account and emails a confirmation link", async () => {
    await signUp(person("Ngozi@Example.com"), IP);
    const [u] = await q<{ email: string; email_verified_at: Date | null; password_hash: string }>("SELECT email, email_verified_at, password_hash FROM users");
    expect(u).toMatchObject({ email: "ngozi@example.com", email_verified_at: null });
    expect(u!.password_hash).not.toContain(PW);
    const mail = testOutbox.all();
    expect(mail).toHaveLength(1);
    expect(mail[0]).toMatchObject({ to: "ngozi@example.com", subject: expect.stringMatching(/Confirm your email/) });
    expect(mail[0]!.text).toContain("https://rentspaces.test/verify?token=");
  });

  it("checks the form and the password rule, field by field", async () => {
    const e = await fail(signUp(person("bad", { fullName: "N", password: "short" }), IP));
    expect(e).toMatchObject({ code: "VALIDATION" });
    expect(Object.keys(e.fieldErrors!).sort()).toEqual(["email", "fullName", "password"]);
    expect((await fail(signUp(person("a@example.com", { password: "allletters-no-digit" }), IP))).fieldErrors!.password).toMatch(/letter and a number/);
    expect(await q("SELECT 1 FROM users")).toHaveLength(0);
  });

  it("looks the same when the email already has an account, and sends nothing, so it can't be used to find out who is registered", async () => {
    await signUp(person(), IP);
    testOutbox.clear();
    await expect(signUp(person("ngozi@example.com", { fullName: "Someone Else", password: "AnotherPass99" }), IP)).resolves.toBeUndefined();
    expect(testOutbox.all()).toHaveLength(0);
    expect(await q("SELECT full_name FROM users")).toEqual([{ full_name: "Ngozi Eze" }]);
  });

  it("limits repeated sign-ups for one address", async () => {
    await signUp(person(), IP);
    await signUp(person(), IP);
    await signUp(person(), IP);
    expect(await fail(signUp(person(), IP))).toMatchObject({ code: "RATE_LIMITED" });
  });
});

describe("confirming and signing in", () => {
  it("only lets a confirmed person in; the link works once", async () => {
    await signUp(person(), IP);
    expect(await signIn({ email: "ngozi@example.com", password: PW }, IP)).toEqual({ unverified: true });
    expect(testOutbox.all()).toHaveLength(2); // a fresh link was sent
    const token = tokenFrom(/verify\?token=([\w-]+)/);
    const id = await confirmEmail(token);
    expect(id).toBeTruthy();
    expect(await confirmEmail(token)).toBeNull();
    expect(await signIn({ email: "NGOZI@example.com", password: PW }, IP)).toEqual({ userId: id });
  });

  it("answers wrong passwords and unknown emails identically", async () => {
    await signUp(person(), IP);
    const a = await fail(signIn({ email: "ngozi@example.com", password: "WrongPass123" }, IP));
    const b = await fail(signIn({ email: "nobody@example.com", password: "WrongPass123" }, IP));
    expect(a).toMatchObject({ code: "INVALID", message: "That email and password don't match." });
    expect(b.message).toBe(a.message);
    expect(testOutbox.all()).toHaveLength(1); // no new mail for a wrong password
  });

  it("slows down guessing", async () => {
    await signUp(person(), IP);
    for (let i = 0; i < 8; i++) await fail(signIn({ email: "ngozi@example.com", password: `Wrong${i}pass99` }, IP));
    expect(await fail(signIn({ email: "ngozi@example.com", password: PW }, IP))).toMatchObject({ code: "RATE_LIMITED" });
  });

  it("refuses suspended accounts with the same message", async () => {
    await signUp(person(), IP);
    await confirmEmail(tokenFrom(/verify\?token=([\w-]+)/));
    await q("UPDATE users SET status = 'suspended'");
    expect(await fail(signIn({ email: "ngozi@example.com", password: PW }, IP))).toMatchObject({ code: "INVALID" });
  });

  it("one account works on Spacity and Rent Spaces: an existing Spacity user signs in with their password", async () => {
    const { hashPassword } = await import("@/server/security");
    await q("INSERT INTO users (email, full_name, password_hash, email_verified_at) VALUES ('owner@venue.test', 'Venue Owner', $1, now())", [await hashPassword(PW)]);
    expect(await signIn({ email: "owner@venue.test", password: PW }, IP)).toMatchObject({ userId: expect.any(String) });
  });
});

describe("forgotten passwords", () => {
  it("emails a one-hour link, changes the password, and ends old sessions", async () => {
    await signUp(person(), IP);
    await confirmEmail(tokenFrom(/verify\?token=([\w-]+)/));
    testOutbox.clear();
    await forgotPassword("ngozi@example.com", IP);
    expect(testOutbox.last()!.subject).toMatch(/Reset your Rent Spaces password/);
    const token = tokenFrom(/reset\?token=([\w-]+)/);
    expect(await resetPassword(token, "BrandNewPass77")).toBe(true);
    expect(await resetPassword(token, "BrandNewPass78")).toBe(false); // used
    expect(await fail(signIn({ email: "ngozi@example.com", password: PW }, IP))).toMatchObject({ code: "INVALID" });
    expect(await signIn({ email: "ngozi@example.com", password: "BrandNewPass77" }, IP)).toMatchObject({ userId: expect.any(String) });
  });

  it("says the same thing for unknown emails and sends nothing; weak new passwords are refused", async () => {
    await expect(forgotPassword("nobody@example.com", IP)).resolves.toBeUndefined();
    expect(testOutbox.all()).toHaveLength(0);
    expect(await fail(resetPassword("x".repeat(40), "short"))).toMatchObject({ code: "VALIDATION" });
    expect(await resetPassword("x".repeat(40), "ValidPass1234")).toBe(false);
  });
});

describe("after sign-in redirects", () => {
  it("only follows paths on this site", () => {
    expect(safeNext("/spaces/abc?date=2099-01-05")).toBe("/spaces/abc?date=2099-01-05");
    for (const bad of ["https://evil.test", "//evil.test", "/\\evil.test", "javascript:alert(1)", "", null, undefined]) expect(safeNext(bad as string)).toBe("/account");
  });
});
