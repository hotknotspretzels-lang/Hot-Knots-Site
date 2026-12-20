"use client";

import { useActionState, useState } from "react";
import { CATERING_OPTIONS, type CateringOptionValue } from "@/lib/catering";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitInquiry, type InquiryFormState } from "@/lib/actions/inquiry";

const initialState: InquiryFormState = { success: false };

export function CateringInquiryForm() {
  const [state, formAction, isPending] = useActionState(
    submitInquiry,
    initialState,
  );
  const [option, setOption] = useState<CateringOptionValue | "">("");

  if (state.success) {
    return (
      <div className="rounded-xl border border-[#7e1e0e]/20 bg-[#f6e2cd] p-6 text-center">
        <p className="text-lg font-semibold text-[#212120]">Thanks for reaching out!</p>
        <p className="mt-1 text-[#212120]/70">
          We got your catering inquiry and will get back to you soon. A 50%
          deposit locks your date once we confirm the details.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input type="hidden" name="inquiry_type" value="catering" />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="catering-name">Name</Label>
          <Input id="catering-name" name="name" required autoComplete="name" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="catering-option">Catering option</Label>
          <select
            id="catering-option"
            name="catering_option"
            required
            value={option}
            onChange={(event) =>
              setOption(event.target.value as CateringOptionValue | "")
            }
            className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <option value="" disabled>
              Choose an option
            </option>
            {CATERING_OPTIONS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="catering-email">Email</Label>
          <Input
            id="catering-email"
            name="email"
            type="email"
            autoComplete="email"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="catering-phone">Phone</Label>
          <Input
            id="catering-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
          />
        </div>
      </div>

      <p className="-mt-2 text-sm text-[#212120]/65">
        Please provide at least an email or a phone number so we can reach you.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="catering-date">Event date</Label>
          <Input id="catering-date" name="event_date" type="date" required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="catering-guests">Estimated guest count</Label>
          <Input
            id="catering-guests"
            name="guest_count"
            type="number"
            min={1}
            required
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="catering-location">Event location</Label>
        <Input
          id="catering-location"
          name="event_location"
          required
          placeholder="Venue name or address"
        />
      </div>

      {option === "drop-off" ? (
        <label className="flex items-start gap-2 rounded-lg border border-[#7e1e0e]/15 bg-[#f6e2cd]/50 px-3 py-3 text-sm">
          <input
            type="checkbox"
            name="queso_warmer"
            value="yes"
            className="mt-0.5 size-4 accent-[#a42713]"
          />
          <span>
            Add the optional electric queso warmer for $25. Leave this unchecked
            if you do not need it.
          </span>
        </label>
      ) : null}

      <div className="flex flex-col gap-2">
        <Label htmlFor="catering-notes">Notes</Label>
        <Textarea
          id="catering-notes"
          name="message"
          rows={5}
          placeholder="Timing, flavor mix, delivery vs. pickup, or anything else we should know."
        />
      </div>

      {state.error ? (
        <p className="text-sm text-destructive">{state.error}</p>
      ) : null}

      <Button
        type="submit"
        disabled={isPending}
        className="self-start bg-[#a42713] text-[#f6e2cd] hover:bg-[#7e1e0e]"
      >
        {isPending ? "Sending…" : "Send catering inquiry"}
      </Button>
    </form>
  );
}
