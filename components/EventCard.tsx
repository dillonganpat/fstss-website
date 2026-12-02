"use client";

import type { FstEvent } from "@/content/events";
import { categoryStyle } from "@/lib/categories";
import { dateLabel, toIcs } from "@/lib/events";
import EventPoster from "./EventPoster";

export default function EventCard({ event, past = false, priority = false }: { event: FstEvent; past?: boolean; priority?: boolean }) {
  function download() {
    const blob = new Blob([toIcs(event)], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${event.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <li className="mb-6 break-inside-avoid overflow-hidden rounded-xl border border-line bg-card shadow-[0_1px_0_rgba(14,26,43,0.04)] transition-transform duration-200 hover:-translate-y-1">
      <EventPoster event={event} priority={priority} />
      <div className="p-5">
        <span className={`inline-block rounded-full px-3 py-0.5 text-sm font-semibold ${categoryStyle[event.category].tag}`}>
          {event.category}
        </span>
        <h3 className="mt-3 text-xl font-bold">{event.title}</h3>
        <p className="mt-2 text-sm font-medium text-dim">{dateLabel(event)}</p>
        <p className="text-sm text-dim">
          {event.time}, {event.location}
        </p>
        <p className="mt-3 text-dim">{event.description}</p>
        {past ? null : (
          <button
            type="button"
            onClick={download}
            className="mt-4 rounded-lg border border-line-strong px-3.5 py-2 text-sm font-semibold hover:bg-paper"
          >
            Add to calendar
          </button>
        )}
      </div>
    </li>
  );
}
