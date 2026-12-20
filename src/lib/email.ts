import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const NOTIFY_TO = "adam@hotknotspretzels.com";
const FROM = "Hot Knots Website <bookings@hotknotspretzels.com>";

export type InquiryNotification = {
  inquiryType: string;
  name: string;
  email: string | null;
  phone: string | null;
  eventLocation: string | null;
  eventDate: string | null;
  eventStartTime: string | null;
  eventEndTime: string | null;
  guestCount: number | null;
  flavorSplit: string | null;
  message: string | null;
};

export async function sendInquiryNotification(inquiry: InquiryNotification) {
  if (!resend) {
    console.warn(
      "RESEND_API_KEY is not set — skipping inquiry notification email.",
    );
    return;
  }

  const timeRange =
    inquiry.eventStartTime || inquiry.eventEndTime
      ? `${inquiry.eventStartTime ?? "?"} – ${inquiry.eventEndTime ?? "?"}`
      : null;

  const lines = [
    `Type: ${inquiry.inquiryType}`,
    `Name: ${inquiry.name}`,
    inquiry.email ? `Email: ${inquiry.email}` : null,
    inquiry.phone ? `Phone: ${inquiry.phone}` : null,
    inquiry.eventLocation ? `Location: ${inquiry.eventLocation}` : null,
    inquiry.eventDate ? `Event date: ${inquiry.eventDate}` : null,
    timeRange ? `Time: ${timeRange}` : null,
    inquiry.guestCount ? `Guest count: ${inquiry.guestCount}` : null,
    inquiry.flavorSplit ? `Flavor split: ${inquiry.flavorSplit}` : null,
    inquiry.message ? `\nMessage:\n${inquiry.message}` : null,
  ].filter((line): line is string => Boolean(line));

  try {
    await resend.emails.send({
      from: FROM,
      to: NOTIFY_TO,
      replyTo: inquiry.email ?? undefined,
      subject: `New ${inquiry.inquiryType} inquiry from ${inquiry.name}`,
      text: lines.join("\n"),
    });
  } catch (error) {
    console.error("Failed to send inquiry notification email:", error);
  }
}
