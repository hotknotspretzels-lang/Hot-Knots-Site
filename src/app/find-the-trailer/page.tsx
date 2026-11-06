import Link from "next/link";
import { createClient } from "@/lib/supabase";
import type { PublicEventDay } from "@/lib/types";
import { EVENT_TYPE_LABELS } from "@/lib/types";
import { cn } from "@/lib/utils";
import { FindTrailerNav } from "./find-trailer-nav";

export const metadata = {
  title: "Find the Trailer | Hot Knots",
  description:
    "Find the Hot Knots food truck near you. See our upcoming schedule of festivals, farmers markets, and pop-ups across Northern Alabama.",
};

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
    <div className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-3xl font-bold">Find the Trailer</h1>
      <p className="mt-2 text-muted-foreground">
        Find us out on the road — here&apos;s where we&apos;re headed next.
      </p>

      <div className="mt-10 flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-heading text-xl">Calendar</h2>
          <FindTrailerNav
            monthLabel={monthLabel}
            year={year}
            monthIndex={monthIndex}
          />
        </div>

        <div className="grid grid-cols-7 gap-px overflow-hidden rounded-lg border bg-border">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div
              key={d}
              className="bg-muted px-1 py-1 text-center text-xs font-medium text-muted-foreground"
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
                  "flex min-h-20 flex-col gap-1 bg-background p-1.5 transition-colors hover:bg-accent/40 sm:min-h-24",
                  !inMonth && "bg-muted/30",
                  isSelected && "ring-1 ring-inset ring-primary/50",
                )}
              >
                <span
                  className={cn(
                    "flex size-6 items-center justify-center rounded-full text-xs",
                    isToday
                      ? "bg-primary font-semibold text-primary-foreground"
                      : inMonth
                        ? "text-foreground"
                        : "text-muted-foreground",
                    isSelected &&
                      !isToday &&
                      "bg-brand-gold font-semibold text-brand-gold-foreground",
                  )}
                >
                  {day.getDate()}
                </span>
                <div className="flex flex-col gap-0.5">
                  {dayEvents.slice(0, 2).map((d) => (
                    <span
                      key={d.id}
                      className="truncate rounded bg-primary/10 px-1 py-0.5 text-[0.65rem] text-primary"
                    >
                      {d.events.name}
                    </span>
                  ))}
                  {dayEvents.length > 2 ? (
                    <span className="text-[0.65rem] text-muted-foreground">
                      +{dayEvents.length - 2} more
                    </span>
                  ) : null}
                </div>
              </Link>
            );
          })}
        </div>

        <div className="rounded-lg border p-4">
          {!dayParam && (
            <p className="text-sm text-muted-foreground">
              Click a day above to see what&apos;s happening.
            </p>
          )}
          {dayParam && (
            <>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold">{selectedDateLabel}</h3>
                <Link
                  href={`/find-the-trailer?month=${monthKey}`}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  Clear
                </Link>
              </div>
              {selectedEvents.length === 0 ? (
                <p className="mt-2 text-sm text-muted-foreground">
                  Nothing scheduled for this day.
                </p>
              ) : (
                <div className="mt-2 flex flex-col gap-2">
                  {selectedEvents.map((d) => (
                    <div key={d.id} className="rounded-md border p-2">
                      <div className="font-medium">{d.events.name}</div>
                      <div className="text-sm text-muted-foreground">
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
          <h2 className="mb-4 font-heading text-xl">Upcoming Highlights</h2>
          {highlights.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No upcoming public events on the calendar right now — check back soon,
              or book us for your own event.
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {highlights.map((d) => (
                <li key={d.id} className="rounded-lg border bg-card p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-medium">{d.events.name}</span>
                    <span className="shrink-0 text-sm text-muted-foreground">
                      {new Date(d.day_date + "T00:00:00").toLocaleDateString(
                        undefined,
                        { weekday: "short", month: "short", day: "numeric" },
                      )}
                    </span>
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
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
          <h2 className="mb-4 font-heading text-xl">Where We&apos;ll Be</h2>
          {nextEvent?.location ? (
            <iframe
              src={`https://www.google.com/maps?q=${encodeURIComponent(nextEvent.location)}&output=embed`}
              className="aspect-video w-full rounded-lg border"
              loading="lazy"
              title={`Map to ${nextEvent.name}`}
            />
          ) : (
            <div className="flex aspect-video w-full items-center justify-center rounded-lg border bg-muted/40 p-4 text-center text-sm text-muted-foreground">
              Location for our next stop will be posted soon — check back!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
