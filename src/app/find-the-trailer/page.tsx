import Link from "next/link";
import { createClient } from "@/lib/supabase";
import type { PublicEventDay } from "@/lib/types";
import { EVENT_TYPE_LABELS } from "@/lib/types";
import { cn } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";
import { primaryButtonClass, textLinkClass } from "@/lib/editorial";
import { FindTrailerNav } from "./find-trailer-nav";

export const metadata = pageMetadata({
  title: "Find the Trailer",
  description:
    "Find the Hot Knots food trailer in Huntsville. See upcoming public stops, festivals, and pop-ups. For private events, request catering.",
  path: "/find-the-trailer",
});

export const dynamic = "force-dynamic";

function toDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatTime(time: string | null): string | null {
  if (!time) return null;
  const [hours, minutes] = time.split(":").map(Number);
  const d = new Date();
  d.setHours(hours, minutes);
  return d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

function formatTimeRange(day: PublicEventDay): string | null {
  const from = formatTime(day.start_time);
  const to = formatTime(day.end_time);
  if (from && to) return `${from} – ${to}`;
  if (from) return from;
  return to ? `Until ${to}` : null;
}

const DAY_SELECT =
  "id, day_date, start_time, end_time, events!inner(id, name, event_date, event_type, location)";

function startOfWeek(d: Date): Date {
  const copy = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  copy.setDate(copy.getDate() - copy.getDay()); // shift back to Sunday
  return copy;
}

export default async function FindTheTrailerPage({
  searchParams,
}: {
  searchParams: Promise<{ month?: string; day?: string }>;
}) {
  const { month: monthParam, day: dayParam } = await searchParams;
  const now = new Date();
  const [year, monthIndex] = monthParam
    ? monthParam.split("-").map((n) => Number(n))
    : [now.getFullYear(), now.getMonth() + 1];
  const targetMonth = new Date(year, monthIndex - 1, 1);
  const monthKey = `${year}-${String(monthIndex).padStart(2, "0")}`;
  const todayKey = toDateKey(now);

  const gridStart = startOfWeek(targetMonth);
  const gridEnd = new Date(gridStart);
  gridEnd.setDate(gridEnd.getDate() + 41); // 6 weeks

  const days: Date[] = [];
  for (let i = 0; i < 42; i++) {
    const d = new Date(gridStart);
    d.setDate(d.getDate() + i);
    days.push(d);
  }

  const supabase = createClient();
  const [{ data: gridDays }, { data: upcoming }] = await Promise.all([
    supabase
      .from("event_days")
      .select(DAY_SELECT)
      .gte("day_date", toDateKey(gridStart))
      .lte("day_date", toDateKey(gridEnd))
      .order("start_time", { ascending: true }),
    supabase
      .from("event_days")
      .select(DAY_SELECT)
      .gte("day_date", todayKey)
      .order("day_date", { ascending: true })
      .order("start_time", { ascending: true })
      .limit(30),
  ]);

  const gridDayList = (gridDays ?? []) as unknown as PublicEventDay[];
  // Next three events, each shown once on its next upcoming day.
  const highlights: PublicEventDay[] = [];
  for (const d of (upcoming ?? []) as unknown as PublicEventDay[]) {
    if (highlights.some((h) => h.events.id === d.events.id)) continue;
    highlights.push(d);
    if (highlights.length === 3) break;
  }

  const eventsByDay = new Map<string, PublicEventDay[]>();
  for (const d of gridDayList) {
    const list = eventsByDay.get(d.day_date) ?? [];
    list.push(d);
    eventsByDay.set(d.day_date, list);
  }

  const monthLabel = targetMonth.toLocaleDateString(undefined, {
    month: "long",
    year: "numeric",
  });

  const selectedEvents = dayParam ? (eventsByDay.get(dayParam) ?? []) : [];
  const selectedDateLabel = dayParam
    ? new Date(`${dayParam}T00:00:00`).toLocaleDateString(undefined, {
        weekday: "long",
        month: "long",
        day: "numeric",
      })
    : null;

  const nextEvent = highlights[0]?.events;

  return (
    <div className="bg-[#f6efe0] text-[#212120]">
      <section className="border-b border-[#212120]/20 bg-[#efe2cc]">
        <div className="mx-auto max-w-5xl px-4 py-10 md:py-12">
          <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-[#7e1e0e] uppercase">
            Private events
          </p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-[-0.015em] sm:text-4xl">
            Need pretzels for your own gathering?
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-[#212120]/80">
            Drop-Off Boxes and the On-Site Food Trailer are booked through the
            catering page. This schedule is for public trailer stops.
          </p>
          <div className="mt-6">
            <Link href="/catering" className={primaryButtonClass}>
              Request Catering
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-[#212120]/20">
        <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
          <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-[#7e1e0e] uppercase">
            Public schedule
          </p>
          <h1 className="mt-4 text-5xl leading-[0.95] font-extrabold tracking-[-0.015em] sm:text-6xl">
            Find the Trailer
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#212120]/80">
            Here is where the Hot Knots trailer is headed next around
            Huntsville. Come by for extra large soft pretzels when we are out
            on the road.
          </p>

          <div className="mt-10 flex flex-col gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-heading text-2xl font-bold tracking-[-0.015em]">
                Calendar
              </h2>
              <FindTrailerNav
                monthLabel={monthLabel}
                year={year}
                monthIndex={monthIndex}
              />
            </div>

            <div className="grid grid-cols-7 border border-[#212120]/20">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                <div
                  key={d}
                  className="border-b border-[#212120]/20 bg-[#efe2cc] px-1 py-2 text-center text-[0.7rem] font-semibold tracking-[0.12em] text-[#212120]/70 uppercase"
                >
                  {d}
                </div>
              ))}
              {days.map((day) => {
                const key = toDateKey(day);
                const inMonth = day.getMonth() === monthIndex - 1;
                const isToday = key === todayKey;
                const isSelected = dayParam === key;
                const dayEvents = eventsByDay.get(key) ?? [];

                return (
                  <Link
                    key={key}
                    href={`/find-the-trailer?month=${monthKey}&day=${key}`}
                    className={cn(
                      "flex min-h-20 flex-col gap-1 border-r border-b border-[#212120]/15 bg-[#f6efe0] p-1.5 transition-colors hover:bg-[#fbf6ec] sm:min-h-24",
                      !inMonth && "bg-[#efe2cc]/50",
                      isSelected && "bg-[#fbf6ec] ring-1 ring-inset ring-[#7e1e0e]",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-6 items-center justify-center text-xs",
                        isToday
                          ? "bg-[#7e1e0e] font-semibold text-[#f6efe0]"
                          : inMonth
                            ? "text-[#212120]"
                            : "text-[#212120]/45",
                        isSelected &&
                          !isToday &&
                          "bg-[#212120] font-semibold text-[#f6efe0]",
                      )}
                    >
                      {day.getDate()}
                    </span>
                    <div className="flex flex-col gap-0.5">
                      {dayEvents.slice(0, 2).map((d) => (
                        <span
                          key={d.id}
                          className="truncate text-[0.65rem] leading-tight text-[#7e1e0e]"
                        >
                          {d.events.name}
                        </span>
                      ))}
                      {dayEvents.length > 2 ? (
                        <span className="text-[0.65rem] text-[#212120]/55">
                          +{dayEvents.length - 2} more
                        </span>
                      ) : null}
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="border border-[#212120]/20 p-4">
              {!dayParam && (
                <p className="text-sm text-[#212120]/70">
                  Click a day above to see what&apos;s happening.
                </p>
              )}
              {dayParam && (
                <>
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold">{selectedDateLabel}</h3>
                    <Link
                      href={`/find-the-trailer?month=${monthKey}`}
                      className="text-sm text-[#212120]/65 hover:text-[#212120]"
                    >
                      Clear
                    </Link>
                  </div>
                  {selectedEvents.length === 0 ? (
                    <p className="mt-2 text-sm text-[#212120]/70">
                      Nothing scheduled for this day.
                    </p>
                  ) : (
                    <div className="mt-3 divide-y divide-[#212120]/15 border-y border-[#212120]/20">
                      {selectedEvents.map((d) => (
                        <div key={d.id} className="py-3">
                          <div className="font-heading text-lg font-bold tracking-[-0.015em]">
                            {d.events.name}
                          </div>
                          <div className="mt-1 text-sm text-[#212120]/70">
                            {[
                              formatTimeRange(d),
                              EVENT_TYPE_LABELS[d.events.event_type],
                              d.events.location,
                            ]
                              .filter(Boolean)
                              .join(" · ")}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="mb-4 font-heading text-2xl font-bold tracking-[-0.015em]">
                Upcoming Highlights
              </h2>
              {highlights.length === 0 ? (
                <p className="text-sm leading-relaxed text-[#212120]/70">
                  No upcoming public events on the calendar right now. Check
                  back soon, or{" "}
                  <Link href="/catering" className={textLinkClass}>
                    request catering
                  </Link>{" "}
                  for your own event.
                </p>
              ) : (
                <ul className="divide-y divide-[#212120]/15 border-y border-[#212120]/20">
                  {highlights.map((d) => (
                    <li key={d.id} className="py-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-heading text-lg font-bold tracking-[-0.015em]">
                          {d.events.name}
                        </span>
                        <span className="shrink-0 text-sm text-[#212120]/65">
                          {new Date(d.day_date + "T00:00:00").toLocaleDateString(
                            undefined,
                            { weekday: "short", month: "short", day: "numeric" },
                          )}
                        </span>
                      </div>
                      <div className="mt-1 text-sm text-[#212120]/70">
                        {[
                          formatTimeRange(d),
                          EVENT_TYPE_LABELS[d.events.event_type],
                          d.events.location,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <h2 className="mb-4 font-heading text-2xl font-bold tracking-[-0.015em]">
                Where We&apos;ll Be
              </h2>
              {nextEvent?.location ? (
                <iframe
                  src={`https://www.google.com/maps?q=${encodeURIComponent(nextEvent.location)}&output=embed`}
                  className="aspect-video w-full border border-[#212120]/25"
                  loading="lazy"
                  title={`Map to ${nextEvent.name}`}
                />
              ) : (
                <div className="flex aspect-video w-full items-center justify-center border border-[#212120]/25 bg-[#efe2cc] p-4 text-center text-sm text-[#212120]/70">
                  Location for our next stop will be posted soon — check back!
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
