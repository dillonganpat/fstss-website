"use client";

import { events } from "@/content/events";
import { useToday } from "@/hooks/useToday";
import { pastEvents, upcomingEvents } from "@/lib/events";
import EventPoster from "./EventPoster";

const tilt = ["-rotate-3", "rotate-2", "-rotate-1"];
const place = ["left-0 top-10", "left-[27%] top-0", "left-[54%] top-14"];

/** Three overlapping posters: the next events, or the latest ones when nothing is coming up. */
export default function HeroPosters() {
  const today = useToday();
  if (!today) return <div className="aspect-[5/4.4] w-full" aria-hidden="true" />;
  const next = upcomingEvents(events, today);
  const shown = (next.length > 0 ? next : pastEvents(events, today)).slice(0, 3);
  return (
    <div className="relative aspect-[5/4.4] w-full" role="group" aria-label="Recent event posters">
      {shown.map((e, i) => (
        <div
          key={`${e.date}-${e.title}`}
          className={`absolute w-[44%] overflow-hidden rounded-lg border border-line bg-card shadow-[0_18px_40px_-18px_rgba(14,26,43,0.45)] ${tilt[i]} ${place[i]}`}
        >
          <EventPoster event={e} priority />
        </div>
      ))}
    </div>
  );
}
