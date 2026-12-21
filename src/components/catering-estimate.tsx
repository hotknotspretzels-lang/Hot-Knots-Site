"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  DEFAULT_FLAVOR_SPLIT,
  DROP_OFF,
  FULFILLMENT_OPTIONS,
  TRAILER,
  estimateDropOff,
  estimateTrailer,
  flavorSplitSummary,
  formatUsd,
  type FlavorSplitValue,
  type FulfillmentValue,
} from "@/lib/catering";
import { dispatchCateringPrefill } from "@/lib/catering-prefill";
import { FlavorSplitPicker } from "@/components/flavor-split-picker";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CATERING_TAX_NOTE } from "@/lib/menu";
import { cn } from "@/lib/utils";

type Track = "drop-off" | "trailer";

export function CateringEstimate() {
  const [track, setTrack] = useState<Track>("drop-off");
  const [guestCount, setGuestCount] = useState(30);
  const [fulfillment, setFulfillment] = useState<FulfillmentValue>("delivery");
  const [includeWarmer, setIncludeWarmer] = useState(false);
  const [flavorSplit, setFlavorSplit] =
    useState<FlavorSplitValue>(DEFAULT_FLAVOR_SPLIT);

  const includeDelivery = fulfillment === "delivery";

  const dropOff = useMemo(
    () =>
      estimateDropOff({
        guestCount,
        includeDelivery,
        includeWarmer,
      }),
    [guestCount, includeDelivery, includeWarmer],
  );
  const trailer = useMemo(() => estimateTrailer(guestCount), [guestCount]);

  const estimateNote = useMemo(() => {
    if (track === "drop-off") {
      const addOns = [
        includeDelivery
          ? dropOff.freeDelivery
            ? "free delivery ($300+)"
            : "$25 delivery"
          : "pickup",
        includeWarmer ? "$25 queso warmer" : null,
      ].filter((item): item is string => Boolean(item));
      const addOnText = addOns.length > 0 ? ` + ${addOns.join(" + ")}` : "";
      const splitText = flavorSplitSummary(flavorSplit);
      return `Working estimate: ${guestCount} guests, Drop-Off Boxes, 1 pretzel per person, ${splitText}${addOnText} (${formatUsd(dropOff.total)} before tax)`;
    }

    const total =
      trailer.low === trailer.high
        ? formatUsd(trailer.low)
        : `${formatUsd(trailer.low)}–${formatUsd(trailer.high)}`;
    return `Working estimate: ${guestCount} guests, On-Site Food Trailer (${total} before tax)`;
  }, [
    track,
    guestCount,
    includeDelivery,
    includeWarmer,
    flavorSplit,
    dropOff.freeDelivery,
    dropOff.total,
    trailer,
  ]);

  function requestEstimate() {
    dispatchCateringPrefill({
      option: track,
      guestCount,
      notes: estimateNote,
      quesoWarmer: track === "drop-off" ? includeWarmer : false,
      flavorSplit: track === "drop-off" ? flavorSplit : undefined,
      fulfillment: track === "drop-off" ? fulfillment : undefined,
    });
    document.getElementById("inquire")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div>
      <div className="border-b border-[#212120]/15 pb-6">
        <h2 className="text-3xl font-bold text-[#212120]">Estimate your total</h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#212120]/70">
          Pick a catering option and guest count to see a working estimate.
          Final pricing is confirmed when we reply. {CATERING_TAX_NOTE}
        </p>
      </div>

      <div className="mt-6 grid border border-[#212120]/15 sm:grid-cols-2">
        <TrackButton
          selected={track === "drop-off"}
          title="Drop-Off Boxes"
          detail={`${formatUsd(DROP_OFF.pricePerPerson)} / person · 1 pretzel per person · ${DROP_OFF.minimumGuests}-person minimum`}
          onClick={() => setTrack("drop-off")}
        />
        <TrackButton
          selected={track === "trailer"}
          title="On-Site Food Trailer"
          detail={`${formatUsd(TRAILER.pricePerPersonLow)}–${formatUsd(TRAILER.pricePerPersonHigh)} / person · ${formatUsd(TRAILER.minimumTotal)} minimum`}
          onClick={() => setTrack("trailer")}
        />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-[minmax(0,12rem)_1fr] sm:items-end">
        <div className="flex flex-col gap-2">
          <Label htmlFor="estimate-guests">Estimated guest count</Label>
          <Input
            id="estimate-guests"
            type="number"
            min={1}
            inputMode="numeric"
            value={guestCount}
            onChange={(event) => {
              const next = Number(event.target.value);
              setGuestCount(Number.isFinite(next) && next > 0 ? next : 1);
            }}
            className="rounded-[3px] border-[#212120]/25 bg-[#f6efe0]"
          />
        </div>

        {track === "drop-off" ? (
          <div className="flex flex-col gap-3">
            <fieldset>
              <legend className="text-sm font-medium text-[#212120]">
                Delivery or pickup
              </legend>
              <div className="mt-2 grid border border-[#212120]/15 sm:grid-cols-2">
                {FULFILLMENT_OPTIONS.map((option) => {
                  const selected = fulfillment === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setFulfillment(option.value)}
                      className={cn(
                        "border-[#212120]/15 px-4 py-3 text-left transition-colors",
                        "border-b last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0",
                        selected
                          ? "bg-[#7e1e0e] text-[#f6efe0]"
                          : "bg-transparent text-[#212120] hover:bg-[#efe2cc]",
                      )}
                    >
                      <span className="block font-heading text-base font-bold tracking-[-0.015em]">
                        {option.label}
                      </span>
                      <span
                        className={cn(
                          "mt-1 block text-xs",
                          selected ? "text-[#f6efe0]/80" : "text-[#212120]/65",
                        )}
                      >
                        {option.value === "delivery" && dropOff.freeDelivery
                          ? "Free delivery ($300+ order)"
                          : option.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="size-4 accent-[#7e1e0e]"
                checked={includeWarmer}
                onChange={(event) => setIncludeWarmer(event.target.checked)}
              />
              $25 queso warmer
            </label>
          </div>
        ) : (
          <p className="text-sm leading-relaxed text-[#212120]/70">
            Trailer pricing is $8–$9 per person depending on the pretzels chosen
            from the{" "}
            <Link
              href="/menu"
              className="font-medium text-[#7e1e0e] underline decoration-[#7e1e0e]/30 underline-offset-4 hover:decoration-[#7e1e0e]"
            >
              full menu
            </Link>
            . The {formatUsd(TRAILER.minimumTotal)} minimum applies when the
            guest count would otherwise come in lower.
          </p>
        )}
      </div>

      {track === "drop-off" ? (
        <>
          {guestCount < DROP_OFF.minimumGuests ? (
            <p className="mt-4 text-sm leading-relaxed text-[#7e1e0e]">
              Drop-Off Boxes have a {DROP_OFF.minimumGuests}-guest minimum (
              {formatUsd(DROP_OFF.minimumTotal)}). This estimate uses that
              minimum so the total stays clear.
            </p>
          ) : null}
          <div className="mt-6">
            <FlavorSplitPicker
              idPrefix="estimate-flavor"
              name="estimate_flavor_split"
              value={flavorSplit}
              onChange={setFlavorSplit}
            />
          </div>
        </>
      ) : null}

      <div className="mt-8 border-t border-[#212120]/15 pt-6">
        {track === "drop-off" ? (
          <>
            <p className="text-[0.7rem] font-semibold tracking-[0.18em] text-[#7e1e0e] uppercase">
              Estimated Drop-Off total
            </p>
            <p className="mt-2 font-heading text-4xl font-bold tracking-[-0.015em] text-[#212120]">
              {formatUsd(dropOff.total)}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#212120]/70">
              {dropOff.usedMinimum
                ? `${DROP_OFF.minimumGuests}-person minimum applied (${formatUsd(DROP_OFF.minimumTotal)} for the knots and dips)`
                : `${guestCount} guests × ${formatUsd(DROP_OFF.pricePerPerson)} · 1 pretzel per person`}
              {includeDelivery
                ? dropOff.freeDelivery
                  ? " · Free delivery ($300+)"
                  : " + $25 delivery (free at $300+)"
                : " · Pickup"}
              {includeWarmer ? " + $25 queso warmer" : ""}
              {` · ${flavorSplitSummary(flavorSplit)}`}
            </p>
          </>
        ) : (
          <>
            <p className="text-[0.7rem] font-semibold tracking-[0.18em] text-[#7e1e0e] uppercase">
              Estimated Trailer total
            </p>
            <p className="mt-2 font-heading text-4xl font-bold tracking-[-0.015em] text-[#212120]">
              {trailer.low === trailer.high
                ? formatUsd(trailer.low)
                : `${formatUsd(trailer.low)}–${formatUsd(trailer.high)}`}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#212120]/70">
              {trailer.usedMinimum
                ? `${formatUsd(TRAILER.minimumTotal)} minimum applied`
                : `${guestCount} guests × ${formatUsd(TRAILER.pricePerPersonLow)}–${formatUsd(TRAILER.pricePerPersonHigh)}`}
              . $8 pretzels and $9 pretzels from the full menu. Up to 3 hours of
              service in the Huntsville area.
            </p>
          </>
        )}
        <p className="mt-3 text-sm text-[#212120]/70">{CATERING_TAX_NOTE}</p>
        <button
          type="button"
          onClick={requestEstimate}
          className="mt-6 inline-flex items-center justify-center rounded-[3px] bg-[#7e1e0e] px-5 py-2.5 text-sm font-semibold text-[#f6efe0] hover:bg-[#a42713]"
        >
          Request This Estimate
        </button>
      </div>
    </div>
  );
}

function TrackButton({
  selected,
  title,
  detail,
  onClick,
}: {
  selected: boolean;
  title: string;
  detail: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "border-[#212120]/15 px-4 py-4 text-left transition-colors sm:px-5",
        "border-b last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0",
        selected
          ? "bg-[#7e1e0e] text-[#f6efe0]"
          : "bg-transparent text-[#212120] hover:bg-[#efe2cc]",
      )}
    >
      <span className="block font-heading text-lg font-bold tracking-[-0.015em]">{title}</span>
      <span
        className={cn(
          "mt-1 block text-xs",
          selected ? "text-[#f6efe0]/80" : "text-[#212120]/65",
        )}
      >
        {detail}
      </span>
    </button>
  );
}
