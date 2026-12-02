import type { Metadata } from "next";
import EventList from "@/components/EventList";
import PageHeading from "@/components/PageHeading";
import { events } from "@/content/events";
import { site } from "@/content/site";
import { toJsonLd } from "@/lib/events";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming and past FSTSS events at UWI St. Augustine.",
};

export default function Events() {
  return (
    <>
      <PageHeading title="Events" intro="What's coming up, and what you may have missed." />
      {events.length > 0 ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(toJsonLd(events, site.url)) }}
        />
      ) : null}
      <EventList showPast />
    </>
  );
}
