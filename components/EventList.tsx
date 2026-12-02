"use client";

import { useState } from "react";
import { events } from "@/content/events";
import { useToday } from "@/hooks/useToday";
import { categories, categoryStyle, type EventCategory } from "@/lib/categories";
import { pastEvents, upcomingEvents } from "@/lib/events";
import EventCard from "./EventCard";

const wall = "columns-1 gap-6 sm:columns-2 lg:columns-3";

/** The poster wall. `limit` shows only the next few; `showPast` adds the archive and the category filter. */
export default function EventList({ limit, showPast = false }: { limit?: number; showPast?: boolean }) {
  const today = useToday();
  const [category, setCategory] = useState<EventCategory | null>(null);

  if (!today) return <p className="text-mute" aria-live="polite">Loading events…</p>;

  const matches = (c: EventCategory) => category === null || c === category;
  const upcoming = upcomingEvents(events, today)
    .filter((e) => matches(e.category))
    .slice(0, limit);
  const recent = limit ? pastEvents(events, today).slice(0, limit) : [];
  const past = showPast ? pastEvents(events, today).filter((e) => matches(e.category)) : [];

  return (
    <div>
      {showPast ? (
        <div role="group" aria-label="Filter events by type" className="mb-10 flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={category === null}
            onClick={() => setCategory(null)}
            className="rounded-full border border-line-strong px-4 py-1.5 text-sm font-semibold aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
          >
            All
          </button>
          {categories.filter((c) => events.some((e) => e.category === c)).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(category === c ? null : c)}
              className="flex items-center gap-2 rounded-full border border-line-strong px-4 py-1.5 text-sm font-semibold aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
            >
              <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${categoryStyle[c].dot}`} />
              {c}
            </button>
          ))}
        </div>
      ) : null}

      {upcoming.length === 0 && !showPast && recent.length > 0 ? (
        <>
          <p className="mb-8 text-lg text-dim">Nothing coming up yet. Here is what we have been up to.</p>
          <ul className={wall}>
            {recent.map((e) => (
              <EventCard key={`${e.date}-${e.title}`} event={e} past />
            ))}
          </ul>
        </>
      ) : upcoming.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line-strong p-6 text-dim">
          Nothing posted yet. Follow @fstssuwi on Instagram to hear first when the next event is announced.
        </p>
      ) : (
        <ul className={wall}>
          {upcoming.map((e, i) => (
            <EventCard key={`${e.date}-${e.title}`} event={e} priority={i < 2} />
          ))}
        </ul>
      )}

      {past.length > 0 ? (
        <section aria-labelledby="past-heading" className="mt-16">
          <h2 id="past-heading" className="mb-6 text-3xl font-extrabold">
            Past events
          </h2>
          <ul className={wall}>
            {past.map((e) => (
              <EventCard key={`${e.date}-${e.title}`} event={e} past />
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
