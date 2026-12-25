import nodemailer from "nodemailer";

export interface GmailPayload {
  fullName: string;
  email: string;
  subject: string;
  projectType: string;
  message: string;
  messageId: string;
}

export function isGmailOAuthConfigured() {
  return Boolean(
    process.env.GMAIL_CLIENT_ID &&
      process.env.GMAIL_CLIENT_SECRET &&
      process.env.GMAIL_REFRESH_TOKEN &&
      process.env.GMAIL_USER
  );
}

export function isGmailSmtpConfigured() {
  return Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);
}

export function isGmailConfigured() {
  return isGmailOAuthConfigured() || isGmailSmtpConfigured();
}

function escapeHtml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildEmailHtml(payload: GmailPayload) {
  return `
    <div style="font-family:Inter,Arial,sans-serif;background:#ECEEEA;padding:32px;color:#0D1F16;">
      <div style="max-width:580px;margin:0 auto;background:#FFFFFF;border-radius:20px;overflow:hidden;border:1px solid rgba(6,59,34,0.12);">
        <div style="background:linear-gradient(135deg,#0B5332,#042415);padding:24px 28px;color:#FFFFFF;">
          <p style="margin:0;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#62EB2D;">New Portfolio Contact</p>
          <h1 style="margin:8px 0 0;font-size:21px;font-weight:700;">${escapeHtml(payload.subject)}</h1>
        </div>
        <div style="padding:28px;font-size:14px;line-height:1.6;">
          <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
            <tr>
              <td style="padding:6px 0;color:#7A8981;width:110px;">Sender</td>
              <td style="padding:6px 0;font-weight:600;color:#0D1F16;">${escapeHtml(payload.fullName)}</td>
            </tr>
            <tr>
              <td style="padding:6px 0;color:#7A8981;">Reply To</td>
              <td style="padding:6px 0;"><a href="mailto:${escapeHtml(payload.email)}" style="color:#00944B;text-decoration:none;">${escapeHtml(payload.email)}</a></td>
            </tr>
            <tr>
              <td style="padding:6px 0;color:#7A8981;">Scope</td>
              <td style="padding:6px 0;color:#063B22;font-weight:600;">${escapeHtml(payload.projectType)}</td>
            </tr>
          </table>
          <div style="padding:18px;background:#F3F7F4;border-radius:14px;border-left:4px solid #00B25A;white-space:pre-wrap;color:#0D1F16;">${escapeHtml(payload.message)}</div>
          <p style="margin:20px 0 0;font-size:11px;color:#7A8981;">Reference ID: ${escapeHtml(payload.messageId)} · Sent from Abdelrahman Sameh Portfolio</p>
        </div>
      </div>
    </div>
  `;
}

function buildEmailText(payload: GmailPayload) {
  return [
    `Subject: ${payload.subject}`,
    `From: ${payload.fullName} <${payload.email}>`,
    `Scope: ${payload.projectType}`,
    `Reference ID: ${payload.messageId}`,
    "",
    payload.message,
  ].join("\n");
}

function toBase64Url(input: string) {
  return Buffer.from(input, "utf8")
    .toString("base64")
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
}

async function sendViaGmailOAuth(payload: GmailPayload) {
  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.GMAIL_CLIENT_ID!,
      client_secret: process.env.GMAIL_CLIENT_SECRET!,
      refresh_token: process.env.GMAIL_REFRESH_TOKEN!,
      grant_type: "refresh_token",
    }),
  });

  if (!tokenRes.ok) {
    const errText = await tokenRes.text().catch(() => "");
    throw new Error(`Gmail OAuth token error: ${tokenRes.status} ${errText}`.trim());
  }

  const tokenData = (await tokenRes.json()) as { access_token?: string };
  if (!tokenData.access_token) {
    throw new Error("Gmail OAuth did not return an access token.");
  }

  const gmailUser = process.env.GMAIL_USER!;
  const to = process.env.CONTACT_TO_EMAIL || gmailUser;
  const boundary = `b-${payload.messageId}`;
  const encodedSubject = `=?UTF-8?B?${Buffer.from(
    `[Portfolio] ${payload.subject} — ${payload.fullName}`
  ).toString("base64")}?=`;

  const rawMime = [
    `From: "Abdelrahman Portfolio" <${gmailUser}>`,
    `To: ${to}`,
    `Reply-To: ${payload.email}`,
    `Subject: ${encodedSubject}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    "Content-Type: text/plain; charset=UTF-8",
    "",
    buildEmailText(payload),
    "",
    `--${boundary}`,
    "Content-Type: text/html; charset=UTF-8",
    "",
    buildEmailHtml(payload),
    "",
    `--${boundary}--`,
  ].join("\r\n");

  const sendRes = await fetch(
    "https://gmail.googleapis.com/gmail/v1/users/me/messages/send",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ raw: toBase64Url(rawMime) }),
    }
  );

  if (!sendRes.ok) {
    const errText = await sendRes.text().catch(() => "");
    throw new Error(`Gmail API send failed: ${sendRes.status} ${errText}`.trim());
  }

  const sent = (await sendRes.json()) as { id?: string };
  return { provider: "gmail-oauth" as const, emailId: sent.id };
}

async function sendViaGmailSmtp(payload: GmailPayload) {
  const gmailUser = process.env.GMAIL_USER!;
  const appPassword = process.env.GMAIL_APP_PASSWORD!.replaceAll(" ", "");
  const to = process.env.CONTACT_TO_EMAIL || gmailUser;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: gmailUser,
      pass: appPassword,
    },
  });

  const info = await transporter.sendMail({
    from: `"Abdelrahman Portfolio" <${gmailUser}>`,
    to,
    replyTo: `${payload.fullName} <${payload.email}>`,
    subject: `[Portfolio] ${payload.subject} — ${payload.fullName}`,
    text: buildEmailText(payload),
    html: buildEmailHtml(payload),
  });

  return { provider: "gmail-smtp" as const, emailId: info.messageId };
}

/**
 * Attempts real Gmail delivery via OAuth2 API first, then Gmail SMTP App Password.
 * Throws if delivery fails — never fakes success.
 */
export async function sendViaGmail(payload: GmailPayload) {
  if (isGmailOAuthConfigured()) {
    return sendViaGmailOAuth(payload);
  }
  if (isGmailSmtpConfigured()) {
    return sendViaGmailSmtp(payload);
  }
  return null;
}
