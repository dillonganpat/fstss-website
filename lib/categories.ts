export const categories = ["Social", "Sports", "Community", "Trip"] as const;
export type EventCategory = (typeof categories)[number];

/** Full class names are written out so Tailwind can find them. */
export const categoryStyle: Record<EventCategory, { poster: string; tag: string; dot: string }> = {
  Social: { poster: "bg-social text-white", tag: "bg-social-tint text-social-dark", dot: "bg-social" },
  Sports: { poster: "bg-sports text-ink", tag: "bg-sports-tint text-sports-dark", dot: "bg-sports" },
  Community: { poster: "bg-community text-white", tag: "bg-community-tint text-community-dark", dot: "bg-community" },
  Trip: { poster: "bg-trip text-white", tag: "bg-trip-tint text-trip-dark", dot: "bg-trip" },
};
