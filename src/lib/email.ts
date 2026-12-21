import { Resend } from "resend";
import { formatClockTime } from "@/lib/datetime";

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
  fulfillment: string | null;
  cateringOption: string | null;
  message: string | null;
};

function timeSummary(inquiry: InquiryNotification): string | null {
  const start = formatClockTime(inquiry.eventStartTime);
  const end = formatClockTime(inquiry.eventEndTime);

  if (inquiry.cateringOption === "Drop-Off Boxes" && start) {
    return `Serve / delivery time: ${start}`;
  }
  if (start && end) return `Time: ${start} – ${end}`;
  if (start) return `Start time: ${start}`;
  if (end) return `End time: ${end}`;
  return null;
}

export async function sendInquiryNotification(inquiry: InquiryNotification) {
  if (!resend) {
    console.warn(
      "RESEND_API_KEY is not set — skipping inquiry notification email.",
    );
    return;
  }

  const lines = [
    `Type: ${inquiry.inquiryType}`,
    `Name: ${inquiry.name}`,
    inquiry.email ? `Email: ${inquiry.email}` : null,
    inquiry.phone ? `Phone: ${inquiry.phone}` : null,
    inquiry.cateringOption ? `Catering option: ${inquiry.cateringOption}` : null,
    inquiry.eventLocation ? `Location: ${inquiry.eventLocation}` : null,
    inquiry.eventDate ? `Event date: ${inquiry.eventDate}` : null,
    timeSummary(inquiry),
    inquiry.guestCount ? `Guest count: ${inquiry.guestCount}` : null,
    inquiry.flavorSplit ? `Flavor split: ${inquiry.flavorSplit}` : null,
    inquiry.fulfillment ? `Delivery / Pickup: ${inquiry.fulfillment}` : null,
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

export async function sendBuyerConfirmation(inquiry: InquiryNotification) {
  if (!resend || !inquiry.email || inquiry.inquiryType !== "catering") {
    return;
  }

  const start = formatClockTime(inquiry.eventStartTime);
  const end = formatClockTime(inquiry.eventEndTime);
  const timeLine =
    inquiry.cateringOption === "Drop-Off Boxes" && start
      ? `Serve / delivery time: ${start}`
      : start && end
        ? `Event time: ${start} – ${end}`
        : start
          ? `Event start time: ${start}`
          : null;

  const lines = [
    `Hi ${inquiry.name},`,
    "",
    "Thanks for reaching out to Hot Knots Pretzels. We received your catering inquiry and will review the details.",
    "",
    inquiry.cateringOption ? `Package: ${inquiry.cateringOption}` : null,
    inquiry.eventDate ? `Event date: ${inquiry.eventDate}` : null,
    timeLine,
    inquiry.guestCount ? `Guest count: ${inquiry.guestCount}` : null,
    inquiry.flavorSplit ? `Flavor split: ${inquiry.flavorSplit}` : null,
    inquiry.fulfillment ? `Delivery / Pickup: ${inquiry.fulfillment}` : null,
    inquiry.eventLocation ? `Location: ${inquiry.eventLocation}` : null,
    "",
    "We typically reply within 24 hours. Submitting this form does not lock the date — a 50% deposit holds it once we confirm the details.",
    "",
    "If you need to add anything, just reply to this email or write adam@hotknotspretzels.com.",
    "",
    "Adam",
    "Hot Knots Pretzels",
  ].filter((line): line is string => line !== null);

  try {
    await resend.emails.send({
      from: FROM,
      to: inquiry.email,
      replyTo: NOTIFY_TO,
      subject: "We received your Hot Knots catering inquiry",
      text: lines.join("\n"),
    });
  } catch (error) {
    console.error("Failed to send buyer confirmation email:", error);
  }
}
