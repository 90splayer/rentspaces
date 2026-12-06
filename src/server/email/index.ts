import "server-only";
import { getEnv } from "@/server/env";

export interface OutgoingEmail {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

const outbox: OutgoingEmail[] = [];
/** In-memory capture used only when NODE_ENV === "test". */
export const testOutbox = { all: () => [...outbox], last: () => outbox[outbox.length - 1], clear: () => void (outbox.length = 0) };

/**
 * Postmark when POSTMARK_API_KEY and EMAIL_FROM are set; a console log in development; a capture in tests.
 * Production without Postmark settings throws: it never pretends an email was sent.
 * NOTE: the Postmark path has not been exercised against the real service from this repository's tests.
 */
export async function sendEmail(msg: OutgoingEmail): Promise<void> {
  const env = getEnv();
  if (env.NODE_ENV === "test") {
    outbox.push(msg);
    return;
  }
  if (env.POSTMARK_API_KEY && env.EMAIL_FROM) {
    const res = await fetch("https://api.postmarkapp.com/email", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", "X-Postmark-Server-Token": env.POSTMARK_API_KEY },
      body: JSON.stringify({ From: env.EMAIL_FROM, To: msg.to, ...(msg.replyTo ? { ReplyTo: msg.replyTo } : {}), Subject: msg.subject, HtmlBody: msg.html, TextBody: msg.text, MessageStream: env.POSTMARK_MESSAGE_STREAM }),
    });
    if (!res.ok) {
      const detail = (await res.json().catch(() => null)) as { ErrorCode?: number; Message?: string } | null;
      throw new Error(`Postmark responded with HTTP ${res.status}${detail ? ` (code ${detail.ErrorCode}: ${detail.Message})` : ""}`);
    }
    return;
  }
  if (env.NODE_ENV === "development") {
    console.log(`\n[email:dev-console] to=${msg.to}\nsubject=${msg.subject}\n${msg.text}\n`);
    return;
  }
  throw new Error("Email delivery is not configured (set POSTMARK_API_KEY and EMAIL_FROM)");
}

/** Sends, but never throws. Returns whether it was delivered. */
export async function trySendEmail(msg: OutgoingEmail): Promise<boolean> {
  try {
    await sendEmail(msg);
    return true;
  } catch (e) {
    console.error("[email] delivery failed", e instanceof Error ? e.message : e);
    return false;
  }
}
