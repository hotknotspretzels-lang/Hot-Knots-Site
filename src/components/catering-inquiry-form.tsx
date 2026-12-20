"use client";

import { useActionState, useEffect, useState } from "react";
import {
  CATERING_OPTIONS,
  DEFAULT_FLAVOR_SPLIT,
  isFlavorSplitValue,
  type CateringOptionValue,
  type FlavorSplitValue,
} from "@/lib/catering";
import { FlavorSplitPicker } from "@/components/flavor-split-picker";
import {
  CATERING_PREFILL_EVENT,
  type CateringPrefill,
} from "@/lib/catering-prefill";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitInquiry, type InquiryFormState } from "@/lib/actions/inquiry";

const initialState: InquiryFormState = { success: false };
const fieldClass =
  "rounded-[3px] border-[#212120]/25 bg-[#f6efe0] focus-visible:border-[#7e1e0e] focus-visible:ring-[#7e1e0e]/20";

export function CateringInquiryForm() {
  const [state, formAction, isPending] = useActionState(
    submitInquiry,
    initialState,
  );
  const [option, setOption] = useState<CateringOptionValue | "">("");
  const [guestCount, setGuestCount] = useState("");
  const [notes, setNotes] = useState("");
  const [quesoWarmer, setQuesoWarmer] = useState(false);
  const [flavorSplit, setFlavorSplit] =
    useState<FlavorSplitValue>(DEFAULT_FLAVOR_SPLIT);

  useEffect(() => {
    function onPrefill(event: Event) {
      const detail = (event as CustomEvent<CateringPrefill>).detail;
      if (
        detail.option === "drop-off" ||
        detail.option === "trailer" ||
        detail.option === "unsure"
      ) {
        setOption(detail.option);
      }
      if (typeof detail.guestCount === "number" && detail.guestCount > 0) {
        setGuestCount(String(detail.guestCount));
      }
      if (typeof detail.quesoWarmer === "boolean") {
        setQuesoWarmer(detail.quesoWarmer);
      }
      if (isFlavorSplitValue(detail.flavorSplit)) {
        setFlavorSplit(detail.flavorSplit);
      }
      if (detail.notes) {
        setNotes((current) => (current.trim() ? current : detail.notes ?? ""));
      }
    }

    window.addEventListener(CATERING_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(CATERING_PREFILL_EVENT, onPrefill);
  }, []);

  if (state.success) {
    return (
      <div className="border-y border-[#212120]/15 py-8">
        <p className="font-heading text-2xl font-bold tracking-[-0.015em] text-[#212120]">Thanks for reaching out.</p>
        <p className="mt-2 max-w-lg leading-relaxed text-[#212120]/70">
          We got your catering inquiry and will get back to you soon. A 50%
          deposit locks your date once we confirm the details.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <input type="hidden" name="inquiry_type" value="catering" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="catering-name">Name</Label>
          <Input
            id="catering-name"
            name="name"
            required
            autoComplete="name"
            className={fieldClass}
          />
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
            className="h-8 w-full rounded-[3px] border border-[#212120]/25 bg-[#f6efe0] px-2.5 text-sm outline-none focus-visible:border-[#7e1e0e] focus-visible:ring-3 focus-visible:ring-[#7e1e0e]/20"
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

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="catering-email">Email</Label>
          <Input
            id="catering-email"
            name="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="catering-phone">Phone</Label>
          <Input
            id="catering-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={fieldClass}
          />
        </div>
      </div>

      <p className="-mt-2 text-sm text-[#212120]/65">
        Please provide at least an email or a phone number so we can reach you.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="catering-date">Event date</Label>
          <Input
            id="catering-date"
            name="event_date"
            type="date"
            required
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="catering-guests">Estimated guest count</Label>
          <Input
            id="catering-guests"
            name="guest_count"
            type="number"
            min={1}
            required
            value={guestCount}
            onChange={(event) => setGuestCount(event.target.value)}
            className={fieldClass}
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
          className={fieldClass}
        />
      </div>

      {option === "drop-off" ? (
        <>
          <FlavorSplitPicker
            idPrefix="inquiry-flavor"
            name="flavor_split"
            value={flavorSplit}
            onChange={setFlavorSplit}
          />
          <label className="flex items-start gap-2 border-y border-[#212120]/12 py-3 text-sm">
            <input
              type="checkbox"
              name="queso_warmer"
              value="yes"
              checked={quesoWarmer}
              onChange={(event) => setQuesoWarmer(event.target.checked)}
              className="mt-0.5 size-4 accent-[#7e1e0e]"
            />
            <span>
              Add the optional electric queso warmer for $25. Leave this unchecked
              if you do not need it.
            </span>
          </label>
        </>
      ) : null}

      <div className="flex flex-col gap-2">
        <Label htmlFor="catering-notes">Notes</Label>
        <Textarea
          id="catering-notes"
          name="message"
          rows={5}
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Timing, delivery vs. pickup, or anything else we should know."
          className={fieldClass}
        />
      </div>

      {state.error ? (
        <p className="text-sm text-destructive">{state.error}</p>
      ) : null}

      <Button
        type="submit"
        disabled={isPending}
        className="self-start rounded-[3px] bg-[#7e1e0e] px-4 text-[#f6efe0] hover:bg-[#a42713]"
      >
        {isPending ? "Sending…" : "Send catering inquiry"}
      </Button>
    </form>
  );
}
