"use client";

import { useEffect, useState } from "react";
import { todayISO } from "@/lib/events";

/** Today's date in Trinidad, set in the browser so "upcoming" is never stale. Null until it is known. */
export function useToday(): string | null {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(todayISO()), []);
  return today;
}
