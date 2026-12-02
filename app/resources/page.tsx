import type { Metadata } from "next";
import PageHeading from "@/components/PageHeading";
import { resources } from "@/content/links";

export const metadata: Metadata = {
  title: "Resources",
  description: "The pages FST students actually need, in one place.",
};

export default function Resources() {
  return (
    <>
      <PageHeading title="Quick links" intro="The pages FST students actually need, in one place." />
      <ul className="divide-y divide-line border-y border-line">
        {resources.map((r) => (
          <li key={r.href}>
            <a
              href={r.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-wrap items-baseline justify-between gap-x-6 py-6 hover:bg-card"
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
    </>
  );
}
