"use client";

import { useMemo, useState } from "react";
import {
  DROP_OFF,
  TRAILER,
  estimateDropOff,
  estimateTrailer,
  formatUsd,
} from "@/lib/catering";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type Track = "drop-off" | "trailer";

export function CateringEstimate() {
  const [track, setTrack] = useState<Track>("drop-off");
  const [guestCount, setGuestCount] = useState(30);
  const [includeDelivery, setIncludeDelivery] = useState(true);
  const [includeWarmer, setIncludeWarmer] = useState(false);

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

  return (
    <div className="rounded-2xl border border-[#7e1e0e]/20 bg-[#fffcf5] p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#212120]">Estimate your total</h2>
          <p className="mt-1 text-sm text-[#212120]/70">
            Pick a catering option and guest count to see a working estimate.
            Final pricing is confirmed when we reply.
          </p>
        </div>
        <a
          href="#inquire"
          className="text-sm font-medium text-[#a42713] hover:underline"
        >
          Jump to the inquiry form
        </a>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <TrackButton
          selected={track === "drop-off"}
          title="Drop-Off Office Boxes"
          detail={`${formatUsd(DROP_OFF.pricePerPerson)} / person · ${DROP_OFF.minimumGuests}-person minimum`}
          onClick={() => setTrack("drop-off")}
        />
        <TrackButton
          selected={track === "trailer"}
          title="On-Site Food Trailer"
          detail={`${formatUsd(TRAILER.pricePerPersonLow)}–${formatUsd(TRAILER.pricePerPersonHigh)} / person · ${formatUsd(TRAILER.minimumTotal)} minimum`}
          onClick={() => setTrack("trailer")}
        />
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-[minmax(0,12rem)_1fr] sm:items-end">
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
          />
        </div>

        {track === "drop-off" ? (
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="size-4 accent-[#a42713]"
                checked={includeDelivery}
                onChange={(event) => setIncludeDelivery(event.target.checked)}
              />
              $25 local delivery
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="size-4 accent-[#a42713]"
                checked={includeWarmer}
                onChange={(event) => setIncludeWarmer(event.target.checked)}
              />
              $25 electric queso warmer
            </label>
          </div>
        ) : (
          <p className="text-sm text-[#212120]/70">
            Trailer pricing is a per-person range. The {formatUsd(TRAILER.minimumTotal)}{" "}
            minimum applies when the guest count would otherwise come in lower.
          </p>
        )}
      </div>

      <div className="mt-5 rounded-xl bg-[#212120] px-4 py-4 text-[#f6e2cd] sm:px-5">
        {track === "drop-off" ? (
          <>
            <p className="text-sm text-[#e7af4e]">Estimated Drop-Off total</p>
            <p className="mt-1 font-heading text-3xl font-bold">
              {formatUsd(dropOff.total)}
            </p>
            <p className="mt-2 text-sm text-[#f6e2cd]/80">
              {dropOff.usedMinimum
                ? `${DROP_OFF.minimumGuests}-person minimum applied (${formatUsd(DROP_OFF.minimumTotal)} for the knots and dips)`
                : `${guestCount} guests × ${formatUsd(DROP_OFF.pricePerPerson)}`}
              {includeDelivery ? " + $25 local delivery" : ""}
              {includeWarmer ? " + $25 electric queso warmer" : ""}
            </p>
          </>
        ) : (
          <>
            <p className="text-sm text-[#e7af4e]">Estimated Trailer total</p>
            <p className="mt-1 font-heading text-3xl font-bold">
              {trailer.low === trailer.high
                ? formatUsd(trailer.low)
                : `${formatUsd(trailer.low)}–${formatUsd(trailer.high)}`}
            </p>
            <p className="mt-2 text-sm text-[#f6e2cd]/80">
              {trailer.usedMinimum
                ? `${formatUsd(TRAILER.minimumTotal)} minimum applied`
                : `${guestCount} guests × ${formatUsd(TRAILER.pricePerPersonLow)}–${formatUsd(TRAILER.pricePerPersonHigh)}`}
              . Up to 2 hours of service within ~20 miles of Huntsville / Madison
              County.
            </p>
          </>
        )}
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
    <Button
      type="button"
      variant="outline"
      onClick={onClick}
      className={cn(
        "h-auto flex-col items-start gap-1 whitespace-normal rounded-xl px-4 py-3 text-left",
        selected
          ? "border-[#a42713] bg-[#a42713] text-[#f6e2cd] hover:bg-[#7e1e0e] hover:text-[#f6e2cd]"
          : "border-[#7e1e0e]/20 bg-[#f6e2cd]/40 text-[#212120] hover:bg-[#f6e2cd]",
      )}
    >
      <span className="font-heading text-base font-semibold">{title}</span>
      <span className={cn("text-xs", selected ? "text-[#f6e2cd]/85" : "text-[#212120]/70")}>
        {detail}
      </span>
    </Button>
  );
}
