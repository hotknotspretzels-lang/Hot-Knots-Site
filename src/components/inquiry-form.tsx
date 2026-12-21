"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitInquiry, type InquiryFormState } from "@/lib/actions/inquiry";
import { fieldClass } from "@/lib/editorial";

const initialState: InquiryFormState = { success: false };

export function InquiryForm() {
  const [state, formAction, isPending] = useActionState(
    submitInquiry,
    initialState,
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  if (state.success) {
    return (
      <div className="border-y border-[#212120]/15 py-8">
        <p className="font-heading text-2xl font-bold tracking-[-0.015em] text-[#212120]">
          Thanks for reaching out.
        </p>
        <p className="mt-2 max-w-lg leading-relaxed text-[#212120]/70">
          We got your message and will get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input type="hidden" name="inquiry_type" value="general" />

      <div className="flex flex-col gap-2">
        <Label htmlFor="inquiry-name">Name</Label>
        <Input
          id="inquiry-name"
          name="name"
          required
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={fieldClass}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="inquiry-email">Email</Label>
        <Input
          id="inquiry-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={fieldClass}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="inquiry-phone">Phone</Label>
        <Input
          id="inquiry-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          className={fieldClass}
        />
      </div>

      {state.error ? null : (
        <p className="-mt-2 text-sm text-[#212120]/65">
          Please provide at least an email or a phone number so we can reach you.
        </p>
      )}

      <div className="flex flex-col gap-2">
        <Label htmlFor="inquiry-message">Message</Label>
        <Textarea
          id="inquiry-message"
          name="message"
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={fieldClass}
        />
      </div>

      {state.error ? (
        <p className="text-sm text-[#7e1e0e]">{state.error}</p>
      ) : null}

      <Button
        type="submit"
        disabled={isPending}
        className="self-start rounded-[3px] bg-[#7e1e0e] px-4 text-[#f6efe0] hover:bg-[#a42713]"
      >
        {isPending ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
