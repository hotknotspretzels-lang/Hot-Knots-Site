"use server";

import { createClient } from "@/lib/supabase";
import { sendInquiryNotification } from "@/lib/email";
import {
  DEFAULT_FLAVOR_SPLIT,
  cateringOptionLabel,
  flavorSplitSummary,
  isFlavorSplitValue,
} from "@/lib/catering";
import type { InquiryType } from "@/lib/types";

export type InquiryFormState = {
  success: boolean;
  error?: string;
};

function optionalText(formData: FormData, key: string): string | null {
  const raw = String(formData.get(key) ?? "").trim();
  return raw || null;
}

export async function submitInquiry(
  _prevState: InquiryFormState,
  formData: FormData,
): Promise<InquiryFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const inquiryType = String(formData.get("inquiry_type") ?? "general") as InquiryType;

  if (!name) {
    return { success: false, error: "Please enter your name." };
  }

  const email = optionalText(formData, "email");
  const phone = optionalText(formData, "phone");

  if (!email && !phone) {
    return {
      success: false,
      error: "Please provide an email or phone number so we can reach you.",
    };
  }

  const guestCountRaw = formData.get("guest_count");
  const guestCount = guestCountRaw ? Number(guestCountRaw) : null;

  const eventLocation = optionalText(formData, "event_location");
  const eventDate = optionalText(formData, "event_date");
  const eventStartTime = optionalText(formData, "event_start_time");
  const eventEndTime = optionalText(formData, "event_end_time");

  const occasion = optionalText(formData, "occasion");
  const cateringOption = optionalText(formData, "catering_option");
  const quesoWarmer = optionalText(formData, "queso_warmer");
  const flavorSplitRaw = optionalText(formData, "flavor_split");
  const flavorSplit =
    cateringOption === "drop-off"
      ? isFlavorSplitValue(flavorSplitRaw)
        ? flavorSplitRaw
        : DEFAULT_FLAVOR_SPLIT
      : null;
  const flavorSplitText = flavorSplitSummary(flavorSplit);
  const rawMessage = optionalText(formData, "message");
  const optionLabel = cateringOptionLabel(cateringOption);
  const detailLines = [
    optionLabel ? `Catering option: ${optionLabel}` : null,
    flavorSplitText ? `Flavor split: ${flavorSplitText}` : null,
    quesoWarmer === "yes" ? "Electric queso warmer: Yes ($25 add-on)" : null,
    occasion ? `Occasion: ${occasion}` : null,
  ].filter((line): line is string => Boolean(line));
  const message = [...detailLines, rawMessage].filter(Boolean).join("\n\n") || null;

  const supabase = createClient();
  const { error } = await supabase.from("inquiries").insert({
    inquiry_type: inquiryType,
    name,
    email,
    phone,
    event_location: eventLocation,
    event_date: eventDate,
    event_start_time: eventStartTime,
    event_end_time: eventEndTime,
    guest_count: guestCount && !Number.isNaN(guestCount) ? guestCount : null,
    message,
  });

  if (error) {
    return {
      success: false,
      error: "Something went wrong submitting your inquiry. Please try emailing us directly.",
    };
  }

  await sendInquiryNotification({
    inquiryType,
    name,
    email,
    phone,
    eventLocation,
    eventDate,
    eventStartTime,
    eventEndTime,
    guestCount: guestCount && !Number.isNaN(guestCount) ? guestCount : null,
    flavorSplit: flavorSplitText,
    message,
  });

  return { success: true };
}
