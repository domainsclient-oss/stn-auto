import { sendEnquiryEmail } from "@/lib/enquiry-email";
import { appendEnquiryRow } from "@/lib/google-sheets";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d][\d\s()-]{6,19}$/;

// Same limits as the form fields.
const LIMITS = { name: 120, company: 160, email: 254, phone: 32, message: 2000 } as const;
type Field = keyof typeof LIMITS;

/**
 * Receives the contact form, saves it as a row in the "STN Auto" tab of the
 * website-leads Google Sheet and emails it to ADMIN_EMAIL.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled in: a bot. Pretend it worked and save nothing.
  if (typeof body.website === "string" && body.website) return Response.json({ ok: true });

  const field = (name: Field) =>
    typeof body[name] === "string" ? (body[name] as string).trim().slice(0, LIMITS[name]) : "";
  const enquiry = {
    name: field("name"),
    company: field("company"),
    email: field("email"),
    phone: field("phone"),
    message: field("message"),
  };

  // Check again on the server; the browser's checks can be skipped.
  if (
    !enquiry.name ||
    !EMAIL_PATTERN.test(enquiry.email) ||
    enquiry.message.length < 2 ||
    (enquiry.phone && !PHONE_PATTERN.test(enquiry.phone))
  ) {
    return Response.json({ error: "Please check the form and try again." }, { status: 400 });
  }

  const submitted = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });

  // Save to the sheet and email the team at the same time. The visitor sees success if
  // either worked, so one failing service never loses an enquiry.
  const [sheet, mail] = await Promise.allSettled([
    appendEnquiryRow([
      submitted,
      enquiry.name,
      enquiry.company,
      enquiry.email,
      enquiry.phone,
      enquiry.message,
    ]),
    sendEnquiryEmail({ submitted, ...enquiry }),
  ]);
  if (sheet.status === "rejected") console.error("Could not save enquiry to Google Sheets:", sheet.reason);
  if (mail.status === "rejected") console.error("Could not email enquiry:", mail.reason);

  if (sheet.status === "rejected" && mail.status === "rejected") {
    return Response.json({ error: "We could not send your enquiry right now." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
