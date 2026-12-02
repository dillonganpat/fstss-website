/**
 * EVENTS: how to add one
 * ----------------------
 * 1. Copy a block below (from `{` to `},`) and paste it into the list.
 * 2. Fill in the fields. `date` must be YYYY-MM-DD (e.g. 2026-09-03).
 * 3. Optional: add `endDate` (YYYY-MM-DD) for multi-day events.
 * 4. Save. Past events move to "Past events" automatically.
 *
 * Example:
 *   {
 *     title: "Welcome Back Lime",
 *     date: "2026-09-03",
 *     time: "5:00 PM",
 *     location: "FST Grounds",
 *     description: "One or two sentences about the event.",
 *     category: "Social", // Social, Sports, Community or Trip
 *     poster: "/assets/posters/welcome-back-lime.jpg", // optional
 *   },
 */
import type { EventCategory } from "@/lib/categories";

export type FstEvent = {
  title: string;
  date: string;
  endDate?: string;
  time: string;
  location: string;
  description: string;
  category: EventCategory;
  /** Optional poster image, e.g. "/assets/posters/cafenation-games-night.jpg". */
  poster?: string;
};

export const events: FstEvent[] = [
  {
    title: "Guild Fest 2026: Pelican Vibe & Tribe",
    date: "2026-09-01",
    endDate: "2026-09-03",
    time: "See the Guild's Instagram for times",
    location: "JFK Quadrangle",
    description: "The UWI St. Augustine Guild of Students' festival. One vibe, one tribe, one UWI.",
    category: "Social",
    poster: "/assets/posters/guild-fest-2026.jpg",
  },
  {
    title: "G.U.A.D.I.Y. Football League Tryouts",
    date: "2026-09-19",
    time: "8:00 AM",
    location: "SPEC field (venue to be confirmed)",
    description: "Tryouts for the G.U.A.D.I.Y. football league. Represent, develop, succeed.",
    category: "Sports",
    poster: "/assets/posters/guadiy-tryouts.jpg",
  },
  {
    title: "Think Pink: Breast Cancer Awareness",
    date: "2026-10-29",
    time: "1:00 PM - 2:30 PM",
    location: "The Atrium, FST",
    description: "Add your pink fingerprint or a painted heart to our breast cancer awareness ribbon. Organised by FSTSS Media & Publications.",
    category: "Community",
    poster: "/assets/posters/think-pink.jpg",
  },
  {
    title: "Cafenation & Games Night",
    date: "2026-11-18",
    time: "5:00 PM - 9:00 PM",
    location: "Student Activity Center (SAC)",
    description: "FST x FASS end-of-semester brain cooler: warm coffee, hot cocoa and games.",
    category: "Social",
    poster: "/assets/posters/cafenation-games-night.jpg",
  },
];
