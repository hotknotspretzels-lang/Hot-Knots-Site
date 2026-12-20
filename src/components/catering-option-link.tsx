"use client";

import type { ReactNode } from "react";
import type { CateringOptionValue } from "@/lib/catering";
import { dispatchCateringPrefill } from "@/lib/catering-prefill";

export function CateringOptionLink({
  option,
  children,
  className,
}: {
  option: Extract<CateringOptionValue, "drop-off" | "trailer">;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href="#inquire"
      className={className}
      onClick={() => {
        dispatchCateringPrefill({ option });
      }}
    >
      {children}
    </a>
  );
}
