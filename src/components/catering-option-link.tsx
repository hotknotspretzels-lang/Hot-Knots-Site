"use client";

import type { ReactNode } from "react";
import type { CateringOptionValue } from "@/lib/catering";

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
        window.dispatchEvent(
          new CustomEvent("hotknots-catering-option", { detail: option }),
        );
      }}
    >
      {children}
    </a>
  );
}
