"use client";

import { useActionState, useEffect, useState } from "react";
import {
  CATERING_OPTIONS,
  DEFAULT_FLAVOR_SPLIT,
  DROP_OFF,
  FULFILLMENT_OPTIONS,
  formatUsd,
  isFlavorSplitValue,
  isFulfillmentValue,
  type CateringOptionValue,
  type FlavorSplitValue,
  type FulfillmentValue,
} from "@/lib/catering";
import { FlavorSplitPicker } from "@/components/flavor-split-picker";
import {
  CATERING_PREFILL_EVENT,
  type CateringPrefill,
} from "@/lib/catering-prefill";
import { todayInBusinessTimeZone } from "@/lib/datetime";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitInquiry, type InquiryFormState } from "@/lib/actions/inquiry";
import { cn } from "@/lib/utils";

const initialState: InquiryFormState = { success: false };
const fieldClass =
  "rounded-[3px] border-[#212120]/25 bg-[#f6efe0] focus-visible:border-[#7e1e0e] focus-visible:ring-[#7e1e0e]/20";

function mergeNotes(current: string, incoming: string) {
  const next = incoming.trim();
  const existing = current
    .split("\n")
    .filter((line) => !line.startsWith("Working estimate:"))
    .join("\n")
    .trim();
  if (!next) return existing;
  if (!existing) return next;
  if (existing.includes(next)) return existing;
  return `${existing}\n\n${next}`;
}

export function CateringInquiryForm() {
  const [state, formAction, isPending] = useActionState(
    submitInquiry,
    initialState,
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [option, setOption] = useState<CateringOptionValue | "">("");
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [notes, setNotes] = useState("");
  const [quesoWarmer, setQuesoWarmer] = useState(false);
  const [flavorSplit, setFlavorSplit] = useState<FlavorSplitValue | "">(
    DEFAULT_FLAVOR_SPLIT,
  );
  const [unsureFlavorSplit, setUnsureFlavorSplit] = useState<
    FlavorSplitValue | ""
  >("");
  const [fulfillment, setFulfillment] = useState<FulfillmentValue | "">("");
  const minDate = todayInBusinessTimeZone();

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
        setUnsureFlavorSplit(detail.flavorSplit);
      }
      if (isFulfillmentValue(detail.fulfillment)) {
        setFulfillment(detail.fulfillment);
      }
      if (detail.notes) {
        setNotes((current) => mergeNotes(current, detail.notes ?? ""));
      }
    }

    window.addEventListener(CATERING_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(CATERING_PREFILL_EVENT, onPrefill);
  }, []);

  if (state.success) {
    return (
      <div className="border-y border-[#212120]/15 py-8">
        <p className="font-heading text-2xl font-bold tracking-[-0.015em] text-[#212120]">
          Thanks for reaching out.
        </p>
        <p className="mt-2 max-w-lg leading-relaxed text-[#212120]/70">
          We got your catering inquiry. We typically reply within 24 hours. A
          50% deposit locks your date once we confirm the details.
        </p>
      </div>
    );
  }

  const guests = Number(guestCount);
  const showDropOffMinimum =
    option === "drop-off" &&
    Number.isFinite(guests) &&
    guests > 0 &&
    guests < DROP_OFF.minimumGuests;
  const needsEventWindow = option === "trailer" || option === "unsure";
  const isDropOffDelivery = option === "drop-off" && fulfillment === "delivery";
  const locationLabel = isDropOffDelivery
    ? "Delivery street address"
    : option === "drop-off" && fulfillment === "pickup"
      ? "Pickup location"
      : "Event location";
  const locationPlaceholder = isDropOffDelivery
    ? "Street address, city, and ZIP"
    : option === "drop-off" && fulfillment === "pickup"
      ? "Where you will pick up the boxes"
      : "Venue name or address";

  return (
    <form
      key={state.attempt ?? "ready"}
      action={formAction}
      className="flex flex-col gap-5"
    >
      <input type="hidden" name="inquiry_type" value="catering" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="catering-name">Name</Label>
          <Input
            id="catering-name"
            name="name"
            required
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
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
            value={email}
            onChange={(event) => setEmail(event.target.value)}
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
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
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
            min={minDate}
            suppressHydrationWarning
            value={eventDate}
            onChange={(event) => setEventDate(event.target.value)}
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

      {showDropOffMinimum ? (
        <p className="-mt-2 text-sm leading-relaxed text-[#7e1e0e]">
          Drop-Off Boxes have a {DROP_OFF.minimumGuests}-guest minimum (
          {formatUsd(DROP_OFF.minimumTotal)}). You can still send this inquiry if
          you want us to quote the {formatUsd(DROP_OFF.minimumTotal)} minimum.
        </p>
      ) : null}

      {option === "drop-off" ? (
        <div className="flex flex-col gap-2">
          <Label htmlFor="catering-serve-time">Serve / delivery time</Label>
          <Input
            id="catering-serve-time"
            name="event_start_time"
            type="time"
            required
            value={startTime}
            onChange={(event) => setStartTime(event.target.value)}
            className={fieldClass}
          />
        </div>
      ) : null}

      {needsEventWindow ? (
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="catering-start-time">Event start time</Label>
            <Input
              id="catering-start-time"
              name="event_start_time"
              type="time"
              required
              value={startTime}
              onChange={(event) => setStartTime(event.target.value)}
              className={fieldClass}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="catering-end-time">Event end time</Label>
            <Input
              id="catering-end-time"
              name="event_end_time"
              type="time"
              required
              value={endTime}
              onChange={(event) => setEndTime(event.target.value)}
              className={fieldClass}
            />
          </div>
        </div>
      ) : null}

      {option === "drop-off" ? (
        <fieldset>
          <legend className="text-sm font-medium text-[#212120]">
            Delivery or pickup
          </legend>
          <p className="mt-1 text-sm leading-relaxed text-[#212120]/65">
            Choose how you want to receive the Drop-Off Boxes.
          </p>
          <div className="mt-3 grid border border-[#212120]/15 sm:grid-cols-2">
            {FULFILLMENT_OPTIONS.map((item) => {
              const selected = fulfillment === item.value;
              const id = `inquiry-fulfillment-${item.value}`;
              return (
                <label
                  key={item.value}
                  htmlFor={id}
                  className={cn(
                    "cursor-pointer border-[#212120]/15 px-4 py-3.5 text-left transition-colors",
                    "border-b last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0",
                    selected
                      ? "bg-[#7e1e0e] text-[#f6efe0]"
                      : "bg-transparent text-[#212120] hover:bg-[#efe2cc]",
                  )}
                >
                  <input
                    id={id}
                    type="radio"
                    name="fulfillment"
                    value={item.value}
                    checked={selected}
                    required
                    onChange={() => setFulfillment(item.value)}
                    className="sr-only"
                  />
                  <span className="block font-heading text-base font-bold tracking-[-0.015em]">
                    {item.label}
                  </span>
                  <span
                    className={cn(
                      "mt-1 block text-xs leading-relaxed",
                      selected ? "text-[#f6efe0]/80" : "text-[#212120]/65",
                    )}
                  >
                    {item.hint}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      <div className="flex flex-col gap-2">
        <Label htmlFor="catering-location">{locationLabel}</Label>
        <Input
          id="catering-location"
          name="event_location"
          required
          placeholder={locationPlaceholder}
          value={eventLocation}
          onChange={(event) => setEventLocation(event.target.value)}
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

      {option === "unsure" ? (
        <div className="border-y border-[#212120]/12 py-4">
          <p className="text-sm font-medium text-[#212120]">
            Flavor split (optional)
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[#212120]/65">
            If you are leaning toward Drop-Off Boxes, you can share a Salted and
            Cinnamon Sugar split now. Leave this blank if you are still deciding.
          </p>
          <div className="mt-3">
            <FlavorSplitPicker
              idPrefix="inquiry-unsure-flavor"
              name={unsureFlavorSplit ? "flavor_split" : undefined}
              value={unsureFlavorSplit}
              onChange={setUnsureFlavorSplit}
            />
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-2">
        <Label htmlFor="catering-notes">Notes</Label>
        <Textarea
          id="catering-notes"
          name="message"
          rows={5}
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Anything else we should know."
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
