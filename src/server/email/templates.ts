import "server-only";
import { getEnv } from "@/server/env";
import type { OutgoingEmail } from "./index";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function layout(title: string, bodyHtml: string, cta?: { label: string; url: string }) {
  return `<!doctype html><html><body style="margin:0;background:#F4F1EA;font-family:Arial,Helvetica,sans-serif;color:#111">
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px">
<table width="560" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:12px;overflow:hidden">
<tr><td style="padding:22px 28px;border-bottom:1px solid #E6E4E0"><img src="${esc(getEnv().APP_URL)}/logo.png" alt="Rent Spaces" height="48" style="display:block;border:0;height:48px;width:auto;font-size:20px;font-weight:bold;color:#141C33"></td></tr>
<tr><td style="padding:28px"><h2 style="margin:0 0 12px;color:#141C33">${esc(title)}</h2>${bodyHtml}
${cta ? `<p style="margin:28px 0"><a href="${esc(cta.url)}" style="background:#E8702A;color:#141C33;font-weight:bold;text-decoration:none;padding:12px 22px;border-radius:8px;display:inline-block">${esc(cta.label)}</a></p>
<p style="font-size:12px;color:#666">If the button doesn't work, copy this link into your browser:<br>${esc(cta.url)}</p>` : ""}</td></tr>
</table></td></tr></table></body></html>`;
}

export function verificationEmail(to: string, name: string, url: string): OutgoingEmail {
  return {
    to,
    subject: "Confirm your email for Rent Spaces",
    html: layout("Confirm your email", `<p>Hi ${esc(name)}, welcome to Rent Spaces. Confirm your email to finish creating your account. The link works for 24 hours.</p>`, { label: "Confirm my email", url }),
    text: `Hi ${name}, welcome to Rent Spaces. Confirm your email to finish creating your account (the link works for 24 hours):\n${url}\n`,
  };
}

export function passwordResetEmail(to: string, name: string, url: string): OutgoingEmail {
  return {
    to,
    subject: "Reset your Rent Spaces password",
    html: layout("Reset your password", `<p>Hi ${esc(name)}, use the button below to choose a new password. The link works for one hour. If you didn't ask for this, you can ignore this email.</p>`, { label: "Choose a new password", url }),
    text: `Hi ${name}, choose a new password (the link works for one hour):\n${url}\nIf you didn't ask for this, ignore this email.\n`,
  };
}

export interface RequestInfo {
  reference: string;
  renterName: string;
  businessName: string;
  spaceName: string;
  when: string;
}

/** To the renter right after they send a request. Makes clear nothing is confirmed yet. */
export function requestSentEmail(to: string, p: RequestInfo & { total: string; url: string }): OutgoingEmail {
  const rows = [["Reference", p.reference], ["Space", `${p.spaceName}, ${p.businessName}`], ["When", p.when], ["Indicative price", p.total]]
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${esc(k!)}</td><td style="padding:4px 0"><strong>${esc(v!)}</strong></td></tr>`).join("");
  return {
    to,
    subject: `We sent your request to ${p.businessName} (${p.reference})`,
    html: layout("Your request is with the venue", `<p>Hi ${esc(p.renterName)}, we have passed your request to <strong>${esc(p.businessName)}</strong>. <strong>Nothing is reserved yet.</strong> The venue will confirm or reply, and we will email you. You pay the venue directly.</p><table cellpadding="0" cellspacing="0" style="font-size:14px">${rows}</table>`, { label: "View my requests", url: p.url }),
    text: `Hi ${p.renterName}, we passed your request to ${p.businessName}. Nothing is reserved yet; the venue will confirm or reply and we will email you. You pay the venue directly.\n\nReference: ${p.reference}\nSpace: ${p.spaceName}\nWhen: ${p.when}\nIndicative price: ${p.total}\n\nYour requests: ${p.url}\n`,
  };
}

/** To the venue's owners: they handle it in Spacity. */
export function newMarketplaceRequestEmail(to: string, p: RequestInfo & { phone: string; email: string; total: string; guests: number | null; message: string | null; url: string }): OutgoingEmail {
  return {
    to,
    subject: `New Rent Spaces request from ${p.renterName} (${p.reference})`,
    html: layout("New request from Rent Spaces", `<p><strong>${esc(p.renterName)}</strong> (${esc(p.phone)}, ${esc(p.email)}) asked to book <strong>${esc(p.spaceName)}</strong> for ${esc(p.when)}${p.guests ? ` for ${p.guests} people` : ""}. Indicative price: ${esc(p.total)}.</p>${p.message ? `<p style="background:#F4F1EA;padding:10px 12px;border-radius:8px">“${esc(p.message)}”</p>` : ""}<p>Nothing is reserved until you create the booking in Spacity.</p>`, { label: "Review request", url: p.url }),
    text: `${p.renterName} (${p.phone}, ${p.email}) asked to book ${p.spaceName} for ${p.when}${p.guests ? ` for ${p.guests} people` : ""}. Indicative price: ${p.total}.\n${p.message ? `Message: "${p.message}"\n` : ""}Nothing is reserved until you create the booking in Spacity.\n\nReview: ${p.url}\n`,
  };
}

export function requestCancelledEmail(to: string, p: RequestInfo & { url: string }): OutgoingEmail {
  return {
    to,
    subject: `${p.renterName} cancelled a Rent Spaces request (${p.reference})`,
    html: layout("A request was cancelled", `<p><strong>${esc(p.renterName)}</strong> cancelled their request for <strong>${esc(p.spaceName)}</strong> on ${esc(p.when)}. You don't need to do anything.</p>`, { label: "Open requests", url: p.url }),
    text: `${p.renterName} cancelled their request for ${p.spaceName} on ${p.when}. You don't need to do anything.\n\n${p.url}\n`,
  };
}
