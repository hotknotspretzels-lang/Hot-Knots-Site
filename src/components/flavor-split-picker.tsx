"use client";

import { FLAVOR_SPLITS, type FlavorSplitValue } from "@/lib/catering";
import { cn } from "@/lib/utils";

export function FlavorSplitPicker({
  value,
  onChange,
  name,
  idPrefix,
}: {
  value: FlavorSplitValue | "";
  onChange: (value: FlavorSplitValue) => void;
  name?: string;
  idPrefix: string;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="text-sm font-medium text-[#212120]">Flavor split</legend>
      <p className="mt-1 text-sm leading-relaxed text-[#212120]/65">
        Choose how to split Salted and Cinnamon Sugar knots for this Drop-Off
        order.
      </p>
      <div className="mt-3 grid border border-[#212120]/15 sm:grid-cols-2">
        {FLAVOR_SPLITS.map((split) => {
          const selected = value === split.value;
          const id = `${idPrefix}-${split.value}`;

          return (
            <label
              key={split.value}
              htmlFor={id}
              className={cn(
                "cursor-pointer border-[#212120]/15 px-4 py-3.5 text-left transition-colors",
                "border-b last:border-b-0 sm:border-r sm:[&:nth-child(2n)]:border-r-0 sm:[&:nth-child(n+3)]:border-b-0",
                "has-[:focus-visible]:relative has-[:focus-visible]:z-10 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#7e1e0e]",
                selected
                  ? "bg-[#7e1e0e] text-[#f6efe0]"
                  : "bg-transparent text-[#212120] hover:bg-[#efe2cc]",
              )}
            >
              <input
                id={id}
                type="radio"
                name={name}
                value={split.value}
                checked={selected}
                required={Boolean(name)}
                onChange={() => onChange(split.value)}
                className="sr-only"
              />
              <span className="flex items-start justify-between gap-3">
                <span className="font-heading text-base font-bold tracking-[-0.015em]">
                  {split.label}
                </span>
                {split.badge ? (
                  <span
                    className={cn(
                      "shrink-0 pt-0.5 text-[0.65rem] font-semibold tracking-[0.14em] uppercase",
                      selected ? "text-[#f6efe0]/80" : "text-[#7e1e0e]",
                    )}
                  >
                    {split.badge}
                  </span>
                ) : null}
              </span>
              <span
                className={cn(
                  "mt-1 block text-xs leading-relaxed",
                  selected ? "text-[#f6efe0]/80" : "text-[#212120]/65",
                )}
              >
                {split.hint}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
