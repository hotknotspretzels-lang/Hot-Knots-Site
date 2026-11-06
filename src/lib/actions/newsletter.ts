"use server";

import { createClient } from "@/lib/supabase";
import { addToSquareCustomerDirectory } from "@/lib/square";

export type NewsletterFormState = {
  success: boolean;
  error?: string;
};

export async function subscribeToNewsletter(
  _prevState: NewsletterFormState,
  formData: FormData,
): Promise<NewsletterFormState> {
  const email = String(formData.get("email") ?? "").trim();

  if (!email || !email.includes("@")) {
    return { success: false, error: "Please enter a valid email address." };
  }

  const supabase = createClient();
  const { error } = await supabase.from("newsletter_signups").insert({ email });

  if (error && error.code !== "23505") {
    return {
      success: false,
      error: "Something went wrong signing you up. Please try again.",
    };
  }

  try {
    await addToSquareCustomerDirectory(email);
  } catch (squareError) {
    console.error("Failed to sync newsletter signup to Square:", squareError);
  }

  return { success: true };
}
