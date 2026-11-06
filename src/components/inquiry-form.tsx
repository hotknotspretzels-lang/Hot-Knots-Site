"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitInquiry, type InquiryFormState } from "@/lib/actions/inquiry";

const initialState: InquiryFormState = { success: false };

export function InquiryForm({ mode }: { mode: "catering" | "contact" }) {
  const [state, formAction, isPending] = useActionState(submitInquiry, initialState);

  if (state.success) {
    return (
      <div className="rounded-lg border bg-accent/50 p-6 text-center">
        <p className="text-lg font-semibold">Thanks for reaching out!</p>
        <p className="mt-1 text-muted-foreground">
          We got your {mode === "catering" ? "inquiry" : "message"} and will get back
          to you soon.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input
        type="hidden"
        name="inquiry_type"
        value={mode === "catering" ? "catering" : "general"}
      />

      <div className="flex flex-col gap-2">
        <Label htmlFor="inquiry-name">Name</Label>
        <Input id="inquiry-name" name="name" required />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="inquiry-email">Email</Label>
        <Input id="inquiry-email" name="email" type="email" />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="inquiry-phone">Phone</Label>
        <Input id="inquiry-phone" name="phone" type="tel" />
      </div>

      <p className="-mt-2 text-sm text-muted-foreground">
        Please provide at least an email or a phone number so we can reach you.
      </p>

      {mode === "catering" ? (
        <>
          <div className="flex flex-col gap-2">
            <Label htmlFor="inquiry-location">Event location / address</Label>
            <Input
              id="inquiry-location"
              name="event_location"
              required
              placeholder="Venue name or address"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="inquiry-date">Date of event</Label>
              <Input id="inquiry-date" name="event_date" type="date" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="inquiry-guests">Estimated guest count</Label>
              <Input id="inquiry-guests" name="guest_count" type="number" min="0" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="inquiry-start-time">Start time</Label>
              <Input id="inquiry-start-time" name="event_start_time" type="time" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="inquiry-end-time">End time</Label>
              <Input id="inquiry-end-time" name="event_end_time" type="time" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="inquiry-occasion">Event type</Label>
            <Input
              id="inquiry-occasion"
              name="occasion"
              placeholder="Wedding, corporate event, block party…"
            />
          </div>
        </>
      ) : null}

      <div className="flex flex-col gap-2">
        <Label htmlFor="inquiry-message">
          {mode === "catering" ? "Tell us about your event" : "Message"}
        </Label>
        <Textarea id="inquiry-message" name="message" rows={5} />
      </div>

      {state.error ? (
        <p className="text-sm text-destructive">{state.error}</p>
      ) : null}

      <Button type="submit" disabled={isPending} className="self-start">
        {isPending ? "Sending…" : "Send"}
      </Button>
    </form>
  );
}
