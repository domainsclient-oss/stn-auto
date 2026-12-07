/**
 * Server-only helper that emails each new enquiry to STN AUTO through Resend.
 * Reads from the environment (.env.local / hosting settings):
 *   RESEND_API_KEY  Resend API key
 *   FROM_EMAIL      sender address, on a domain verified in Resend (e.g. enquiries@mailer.stnauto.in)
 *   ADMIN_EMAIL     where enquiries go; several addresses may be separated by commas
 */
import { EMAIL_LOGO_PNG_BASE64, EMAIL_LOGO_SIZE } from "@/lib/email-logo";
import { site } from "@/lib/site";

export type Enquiry = {
  submitted: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
};

// The live site, linked from the email footer.
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://stnauto.in").replace(/\/$/, "");
const LOGO_CID = "stn-auto-logo";

// Brand colours, written out because email clients ignore CSS variables.
const INK = "#131313"; // logo black
const BLUE = "#04A7EA"; // logo blue
const TEXT = "#1A1A1A";
const MUTED = "#5F6368";
const LINE = "#E6E6E6";
const PAGE = "#F2F2F2";

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** "a@x.com, b@y.com" -> ["a@x.com", "b@y.com"] */
const parseRecipients = (value: string | undefined) =>
  (value ?? "").split(/[,;\s]+/).map((address) => address.trim()).filter(Boolean);

function buildHtml(enquiry: Enquiry) {
  const email = escapeHtml(enquiry.email);
  const rows: [string, string][] = [
    ["Name", escapeHtml(enquiry.name)],
    ["Company", escapeHtml(enquiry.company) || "&ndash;"],
    ["Email", `<a href="mailto:${email}" style="color:${BLUE};text-decoration:none;">${email}</a>`],
    [
      "Phone",
      enquiry.phone
        ? `<a href="tel:${escapeHtml(enquiry.phone.replace(/[^\d+]/g, ""))}" style="color:${TEXT};text-decoration:none;">${escapeHtml(enquiry.phone)}</a>`
        : "&ndash;",
    ],
  ];

  const detailRows = rows
    .map(
      ([label, value], index) => `
          <tr>
            <td style="padding:12px 0;${index ? `border-top:1px solid ${LINE};` : ""}width:110px;vertical-align:top;font-size:13px;color:${MUTED};">${label}</td>
            <td style="padding:12px 0;${index ? `border-top:1px solid ${LINE};` : ""}vertical-align:top;font-size:15px;font-weight:600;color:${TEXT};">${value}</td>
          </tr>`,
    )
    .join("");

  const replySubject = encodeURIComponent(`Re: Your enquiry to ${site.shortName}`);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only">
<title>New website enquiry</title>
</head>
<body style="margin:0;padding:0;background:${PAGE};font-family:Arial,Helvetica,sans-serif;-webkit-font-smoothing:antialiased;">
  <div style="display:none;max-height:0;overflow:hidden;">New enquiry from ${escapeHtml(enquiry.name)}${enquiry.company ? `, ${escapeHtml(enquiry.company)}` : ""}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAGE};">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FFFFFF;border-radius:14px;overflow:hidden;">

          <!-- Header: black band with the logo on a white tile, blue rule underneath -->
          <tr>
            <td align="center" style="background:${INK};padding:28px 24px;">
              <table role="presentation" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background:#FFFFFF;border-radius:10px;padding:12px 20px;">
                    <img src="cid:${LOGO_CID}" width="${EMAIL_LOGO_SIZE.width}" height="${EMAIL_LOGO_SIZE.height}" alt="${escapeHtml(site.shortName)}" style="display:block;border:0;width:${EMAIL_LOGO_SIZE.width}px;height:${EMAIL_LOGO_SIZE.height}px;">
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr><td style="background:${BLUE};height:4px;line-height:4px;font-size:0;">&nbsp;</td></tr>

          <!-- Title -->
          <tr>
            <td style="padding:32px 32px 8px;">
              <p style="margin:0;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;font-weight:700;color:${BLUE};">Website enquiry</p>
              <h1 style="margin:8px 0 0;font-size:24px;line-height:1.3;font-weight:700;color:${TEXT};">New enquiry from ${escapeHtml(enquiry.name)}</h1>
              <p style="margin:6px 0 0;font-size:13px;color:${MUTED};">Received ${escapeHtml(enquiry.submitted)} IST</p>
            </td>
          </tr>

          <!-- Details -->
          <tr>
            <td style="padding:16px 32px 8px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${detailRows}
              </table>
            </td>
          </tr>

          <!-- Message -->
          <tr>
            <td style="padding:16px 32px 8px;">
              <p style="margin:0 0 10px;font-size:13px;color:${MUTED};">Message</p>
              <div style="background:${PAGE};border:1px solid ${LINE};border-radius:8px;padding:16px 18px;font-size:15px;line-height:1.6;color:${TEXT};white-space:pre-wrap;">${escapeHtml(enquiry.message)}</div>
            </td>
          </tr>

          <!-- Reply button -->
          <tr>
            <td style="padding:24px 32px 36px;">
              <table role="presentation" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background:${INK};border-radius:8px;">
                    <a href="mailto:${email}?subject=${replySubject}" style="display:inline-block;padding:14px 28px;font-size:15px;font-weight:700;color:#FFFFFF;text-decoration:none;">Reply to</a>
                  </td>
                </tr>
              </table>
              <p style="margin:12px 0 0;font-size:13px;color:${MUTED};">Or just press Reply: it goes straight to ${email}.</p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:${INK};padding:24px 32px;">
              <p style="margin:0;font-size:12px;color:#A6A6A6;">Sent from the contact form on <a href="${escapeHtml(SITE_URL)}" style="color:#FFFFFF;text-decoration:underline;">${escapeHtml(SITE_URL.replace(/^https?:\/\//, ""))}</a></p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildText(enquiry: Enquiry) {
  return [
    `New website enquiry - ${site.shortName}`,
    `Received ${enquiry.submitted} IST`,
    "",
    `Name: ${enquiry.name}`,
    `Company: ${enquiry.company || "-"}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone || "-"}`,
    "",
    "Message:",
    enquiry.message,
    "",
    `Reply to this email to answer ${enquiry.name} directly.`,
    "",
    `Sent from the contact form on ${SITE_URL.replace(/^https?:\/\//, "")}`,
  ].join("\n");
}

export async function sendEnquiryEmail(enquiry: Enquiry) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.FROM_EMAIL?.trim();
  const to = parseRecipients(process.env.ADMIN_EMAIL);
  if (!apiKey || !from || to.length === 0) {
    throw new Error("Email settings are missing. Check RESEND_API_KEY, FROM_EMAIL and ADMIN_EMAIL.");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      // A bare address gets "STN AUTO Website" as its display name; "Name <address>" is used as given.
      from: from.includes("<") ? from : `${site.shortName} Website <${from}>`,
      to,
      reply_to: enquiry.email,
      subject: `New enquiry from ${enquiry.name} - ${site.shortName}`,
      html: buildHtml(enquiry),
      text: buildText(enquiry),
      // The logo travels inside the email (shown via cid:), so it never depends on a deployed file.
      attachments: [{ filename: "stn-auto-logo.png", content: EMAIL_LOGO_PNG_BASE64, content_id: LOGO_CID }],
    }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Resend request failed (${response.status}): ${await response.text()}`);
}
