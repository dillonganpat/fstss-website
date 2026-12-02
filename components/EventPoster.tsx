import Image from "next/image";
import type { FstEvent } from "@/content/events";
import { categoryStyle } from "@/lib/categories";
import { dateParts } from "@/lib/events";

/**
 * The event's own poster when there is one. Otherwise a typographic poster
 * in the category colour, so every card in the wall still looks finished.
 */
export default function EventPoster({ event, priority = false }: { event: FstEvent; priority?: boolean }) {
  if (event.poster) {
    return (
      <Image
        src={event.poster}
        alt={`Poster for ${event.title}`}
        width={1080}
        height={1350}
        priority={priority}
        className="h-auto w-full"
      />
    );
  }
  const start = dateParts(event.date);
  return (
    <div
      className={`relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden p-6 ${categoryStyle[event.category].poster}`}
    >
      <span aria-hidden="true" className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/15" />
      <span aria-hidden="true" className="absolute -bottom-16 -left-10 h-56 w-56 rounded-full border-[14px] border-white/15" />
      <span aria-hidden="true" className="absolute bottom-24 right-8 h-14 w-14 rounded-full bg-gold" />
      <p className="relative font-display text-lg font-semibold">{event.category}</p>
      <div className="relative">
        <p className="font-display text-[7.5rem] font-extrabold leading-[0.8] tracking-tighter">{start.day}</p>
        <p className="mt-2 font-display text-3xl font-bold">
          {start.month.charAt(0) + start.month.slice(1).toLowerCase()} {start.year}
        </p>
      </div>
    </div>
  );
}
