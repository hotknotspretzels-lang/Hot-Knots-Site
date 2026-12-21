"use client";

import { useRouter } from "next/navigation";
import { secondaryButtonClass } from "@/lib/editorial";

export function FindTrailerNav({
  monthLabel,
  year,
  monthIndex,
}: {
  monthLabel: string;
  year: number;
  monthIndex: number;
}) {
  const router = useRouter();

  function go(offset: number) {
    const d = new Date(year, monthIndex - 1 + offset, 1);
    const m = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    router.push(`/find-the-trailer?month=${m}`);
  }

  function goToday() {
    const now = new Date();
    const m = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    router.push(`/find-the-trailer?month=${m}`);
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" className={secondaryButtonClass} onClick={() => go(-1)}>
        ← Prev
      </button>
      <button type="button" className={secondaryButtonClass} onClick={goToday}>
        Today
      </button>
      <button type="button" className={secondaryButtonClass} onClick={() => go(1)}>
        Next →
      </button>
      <span className="ml-2 font-heading text-sm font-bold tracking-[-0.015em]">
        {monthLabel}
      </span>
    </div>
  );
}
