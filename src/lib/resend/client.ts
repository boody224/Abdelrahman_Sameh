import { Resend } from "resend";

export function isResendConfigured() {
  return Boolean(process.env.RESEND_API_KEY);
}

export async function sendPortfolioInquiryEmail(payload: {
  fullName: string;
  email: string;
  subject: string;
  projectType: string;
  message: string;
  messageId: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { sent: false, mode: "preview" as const };
  }

  const resend = new Resend(apiKey);
  const from =
    process.env.RESEND_FROM_EMAIL ||
    "Abdelrahman Portfolio <onboarding@resend.dev>";
  const to = process.env.CONTACT_EMAIL;
  if (!to) {
    throw new Error("CONTACT_EMAIL is not configured.");
  }

  const { data, error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: payload.email,
    subject: `[Portfolio Inquiry] ${payload.subject} — ${payload.fullName}`,
    text: [
      `New inquiry from ${payload.fullName} (${payload.email})`,
      `Subject: ${payload.subject}`,
      `Project Type: ${payload.projectType}`,
      `Reference ID: ${payload.messageId}`,
      "",
      payload.message,
    ].join("\n"),
    html: `
      <div style="font-family:Inter,Arial,sans-serif;background:#ECEEEA;padding:32px;color:#0D1F16;">
        <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border-radius:20px;overflow:hidden;border:1px solid rgba(6,59,34,0.1);">
          <div style="background:linear-gradient(135deg,#063B22,#0B5332);padding:24px 28px;color:#FFFFFF;">
            <p style="margin:0;font-size:12px;letter-spacing:0.14em;text-transform:uppercase;color:#4EE61C;">New Portfolio Inquiry</p>
            <h1 style="margin:8px 0 0;font-size:22px;font-weight:700;">${escapeHtml(payload.subject)}</h1>
          </div>
          <div style="padding:28px;">
            <p style="margin:0 0 6px;font-size:13px;color:#4E5D55;">Project type</p>
            <p style="margin:0 0 18px;font-size:15px;font-weight:600;">${escapeHtml(payload.projectType)}</p>
            <p style="margin:0 0 6px;font-size:13px;color:#4E5D55;">From</p>
            <p style="margin:0 0 18px;font-size:15px;font-weight:600;">${escapeHtml(payload.fullName)} &lt;${escapeHtml(payload.email)}&gt;</p>
            <p style="margin:0 0 6px;font-size:13px;color:#4E5D55;">Message</p>
            <div style="padding:16px;background:#F3F7F4;border-radius:12px;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(payload.message)}</div>
            <p style="margin:20px 0 0;font-size:11px;color:#7A8981;">Reference: ${escapeHtml(payload.messageId)}</p>
          </div>
        </div>
      </div>
    `,
  });

  if (error) {
    throw new Error(error.message);
  }

  return { sent: true, mode: "live" as const, emailId: data?.id };
}

function escapeHtml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
