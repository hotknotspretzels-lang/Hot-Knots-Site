"use server";

import { createClient } from "@/lib/supabase";
import {
  sendBuyerConfirmation,
  sendInquiryNotification,
} from "@/lib/email";
import {
  cateringOptionLabel,
  flavorSplitSummary,
  fulfillmentLabel,
  isFlavorSplitValue,
  isFulfillmentValue,
} from "@/lib/catering";
import { isIsoDate, isPastBusinessDate } from "@/lib/datetime";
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
  const fulfillmentRaw = optionalText(formData, "fulfillment");
  const isCatering = inquiryType === "catering";

  if (isCatering) {
    if (!cateringOption) {
      return { success: false, error: "Please choose a catering option." };
    }
    if (!eventDate || !isIsoDate(eventDate)) {
      return { success: false, error: "Please choose an event date." };
    }
    if (isPastBusinessDate(eventDate)) {
      return {
        success: false,
        error: "Please choose today or a future event date.",
      };
    }
    if (!guestCount || Number.isNaN(guestCount) || guestCount < 1) {
      return { success: false, error: "Please enter an estimated guest count." };
    }
    if (!eventLocation) {
      return { success: false, error: "Please enter the event location." };
    }
    if (!eventStartTime) {
      return {
        success: false,
        error:
          cateringOption === "drop-off"
            ? "Please enter a serve / delivery time."
            : "Please enter an event start time.",
      };
    }
    if (
      (cateringOption === "trailer" || cateringOption === "unsure") &&
      !eventEndTime
    ) {
      return { success: false, error: "Please enter an event end time." };
    }
    if (cateringOption === "drop-off" && !isFulfillmentValue(fulfillmentRaw)) {
      return {
        success: false,
        error: "Please choose delivery or pickup for Drop-Off Boxes.",
      };
    }
    if (cateringOption === "drop-off" && !isFlavorSplitValue(flavorSplitRaw)) {
      return {
        success: false,
        error: "Please choose a flavor split for Drop-Off Boxes.",
      };
    }
  }

  const flavorSplit =
    cateringOption === "drop-off" || cateringOption === "unsure"
      ? isFlavorSplitValue(flavorSplitRaw)
        ? flavorSplitRaw
        : null
      : null;
  const flavorSplitText = flavorSplitSummary(flavorSplit);
  const fulfillment =
    cateringOption === "drop-off" && isFulfillmentValue(fulfillmentRaw)
      ? fulfillmentRaw
      : null;
  const fulfillmentText = fulfillmentLabel(fulfillment);
  const rawMessage = optionalText(formData, "message");
  const optionLabel = cateringOptionLabel(cateringOption);
  const detailLines = [
    optionLabel ? `Catering option: ${optionLabel}` : null,
    flavorSplitText ? `Flavor split: ${flavorSplitText}` : null,
    fulfillmentText ? `Delivery / Pickup: ${fulfillmentText}` : null,
    quesoWarmer === "yes" ? "Electric queso warmer: Yes ($25 add-on)" : null,
    occasion ? `Occasion: ${occasion}` : null,
  ].filter((line): line is string => Boolean(line));
  const message = [...detailLines, rawMessage].filter(Boolean).join("\n\n") || null;
  const storedEndTime =
    cateringOption === "drop-off" ? null : eventEndTime;

  const supabase = createClient();
  const { error } = await supabase.from("inquiries").insert({
    inquiry_type: inquiryType,
    name,
    email,
    phone,
    event_location: eventLocation,
    event_date: eventDate,
    event_start_time: eventStartTime,
    event_end_time: storedEndTime,
    guest_count: guestCount && !Number.isNaN(guestCount) ? guestCount : null,
    message,
  });

  if (error) {
    return {
      success: false,
      error: "Something went wrong submitting your inquiry. Please try emailing us directly.",
    };
  }

  const notification = {
    inquiryType,
    name,
    email,
    phone,
    eventLocation,
    eventDate,
    eventStartTime,
    eventEndTime: storedEndTime,
    guestCount: guestCount && !Number.isNaN(guestCount) ? guestCount : null,
    flavorSplit: flavorSplitText,
    fulfillment: fulfillmentText,
    cateringOption: optionLabel,
    message,
  };

  await sendInquiryNotification(notification);

  try {
    await sendBuyerConfirmation(notification);
  } catch (confirmationError) {
    console.error(
      "Buyer confirmation email failed after the inquiry was saved:",
      confirmationError,
    );
  }

  return { success: true };
}
