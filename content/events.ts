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
 *   },
 */
export type FstEvent = {
  title: string;
  date: string;
  endDate?: string;
  time: string;
  location: string;
  description: string;
};

export const events: FstEvent[] = [
  {
    title: "FST Marketplace: Valentine's Edition",
    date: "2026-02-12",
    time: "10:00 AM - 5:00 PM",
    location: "JFK Quadrangle",
    description: "Student vendors exhibited, promoted and sold their businesses.",
  },
  {
    title: "Valentine's Sip & Paint",
    date: "2026-02-14",
    time: "1:00 PM - 3:00 PM",
    location: "FST Undercroft",
    description: "A guided painting session with food and drinks. $80 per person or $150 per couple.",
  },
  {
    title: "Pawsitive Vibes",
    date: "2026-03-12",
    time: "See Instagram @fstssuwi",
    location: "LRC Greens",
    description: "A pet-friendly event with ESS, TTSCPA and the Pug Association.",
  },
  {
    title: "FST x FMS Sports Day",
    date: "2026-03-19",
    time: "12:00 PM - 5:00 PM",
    location: "UWI St. Augustine",
    description: "Track and relays, tug of war, obstacle races, chant off and water balloon toss.",
  },
  {
    title: "Open Mic Poetry Night",
    date: "2026-04-01",
    time: "6:00 PM - 9:00 PM",
    location: "LRC Greens",
    description: "An evening of poetry and open mic. Bring your blankets.",
  },
  {
    title: "FSTSS Cafenation",
    date: "2026-04-09",
    time: "8:00 PM - 9:00 PM",
    location: "Student Activity Center",
    description: "Free coffee. Bring your own mug, tell a friend and come sip and study.",
  },
  {
    title: "Turtle Watching at Grande Riviere",
    date: "2026-05-11",
    time: "3:00 PM - 11:30 PM",
    location: "Grande Riviere (meet at JFK, 2:50 PM)",
    description: "A trip with the UWI Biological Society. Cost $100. Bring your own snacks.",
  },
  {
    title: "Open Donation Drive",
    date: "2026-07-07",
    endDate: "2026-08-07",
    time: "Ongoing",
    location: "Guild Offices, ground floor, SAC",
    description: "Collection of clothing, baby products, canned foods and hygiene items for families affected by the Venezuela earthquake.",
  },
  {
    title: "G.U.A.D.I.Y. Football League Tryouts",
    date: "2026-09-19",
    time: "8:00 AM",
    location: "Spec Field (venue to be confirmed)",
    description: "Tryouts for the faculty football league.",
  },
  {
    title: "Think Pink: Breast Cancer Awareness",
    date: "2026-10-29",
    time: "1:00 PM - 2:30 PM",
    location: "The Atrium, FST",
    description: "Stop by, leave your mark and stand in support of breast cancer awareness.",
  },
  {
    title: "Cafenation & Games Night",
    date: "2026-11-18",
    time: "5:30 PM",
    location: "Student Activity Center",
    description: "FST and FASS present an evening of coffee, games and good company.",
  },
];
