import Image from "next/image";
import Link from "next/link";
import EventList from "@/components/EventList";
import HeroPosters from "@/components/HeroPosters";
import { resources } from "@/content/links";
import { council, memberCount } from "@/lib/council";

const buttonPrimary = "rounded-lg bg-ink px-6 py-3 font-semibold text-white hover:bg-ink/85";
const buttonSecondary = "rounded-lg border border-ink px-6 py-3 font-semibold hover:bg-ink hover:text-white";

export default function Home() {
  const faces = council.flatMap((g) => g.members).slice(0, 9);
  return (
    <>
      <section className="mt-12 grid items-center gap-12 md:grid-cols-[1.05fr_1fr]">
        <div>
          <h1 className="text-5xl font-extrabold sm:text-6xl lg:text-7xl">
            Faculty of Science and Technology Student Society
          </h1>
          <span aria-hidden="true" className="mt-6 block h-1.5 w-24 rounded-full bg-gold" />
          <p className="mt-6 max-w-lg text-xl text-dim">
            Events, resources and {memberCount(council)} council members working for every student in the faculty.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/events/" className={buttonPrimary}>
              See events
            </Link>
            <Link href="/about/" className={buttonSecondary}>
              Meet the council
            </Link>
          </div>
        </div>
        <HeroPosters />
      </section>

      <section className="mt-24" aria-labelledby="events-heading">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <h2 id="events-heading" className="text-4xl font-extrabold">
            What&apos;s on
          </h2>
          <Link href="/events/" className="font-semibold underline decoration-gold decoration-[3px] underline-offset-8">
            All events and past posters
          </Link>
        </div>
        <EventList limit={3} />
      </section>

      <section className="mt-24 rounded-2xl bg-card p-8 sm:p-12" aria-labelledby="council-heading">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 id="council-heading" className="text-4xl font-extrabold">
              Your council for 2026-2027
            </h2>
            <p className="mt-4 max-w-md text-dim">
              Students from every department, from Computer Science to Biochemistry. Find your representative and say hello.
            </p>
            <Link href="/about/" className={`${buttonSecondary} mt-6 inline-block`}>
              Meet everyone
            </Link>
          </div>
          <ul className="grid grid-cols-3 gap-3" aria-label="Some council members">
            {faces.map((m) => (
              <li key={m.name}>
                <Image
                  src={`/assets/team/${m.photo}`}
                  alt={`${m.name}, ${m.role}`}
                  width={200}
                  height={200}
                  className="aspect-square w-full rounded-xl object-cover"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-24" aria-labelledby="links-heading">
        <h2 id="links-heading" className="mb-8 text-4xl font-extrabold">
          Quick links
        </h2>
        <ul className="divide-y divide-line border-y border-line">
          {resources.map((r) => (
            <li key={r.href}>
              <a
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-wrap items-baseline justify-between gap-x-6 py-5 hover:bg-card"
              >
                <span className="font-display text-2xl font-bold">
                  {r.title}
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
                <span className="text-dim">{r.description}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
