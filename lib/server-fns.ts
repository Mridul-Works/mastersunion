/*
 * Stand-ins for the live site's server functions.
 *
 * mastersunion.org loads this data from its own backend. This copy never calls
 * that backend: reads return a saved snapshot (or nothing), and writes are
 * no-ops. Wire these to real endpoints when the backend for this app exists.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */

import homeSnapshot from "@/data/snapshots/home.json";

/** Global programme catalogue shown in the Programme Finder (snapshot of the live data). */
export async function fetchGlobalPrograms(): Promise<any> {
  return homeSnapshot.programs;
}

/** Visitor country code ("IN", "US"...) from the live site's geo lookup. Unknown here. */
export async function fetchVisitorCountry(): Promise<any> {
  return null;
}

/** Application status for one programme page (open, waitlist, closed), looked up by slug. */
export async function fetchProgramStatus(_slug?: string): Promise<any> {
  return [];
}

/** Live sessions and campus events (snapshot of the live data). */
export async function fetchEvents(): Promise<any> {
  return homeSnapshot.events;
}

/** City suggestions for the event registration form. */
export async function searchCities(_query: string): Promise<{ cities: any[]; error?: string }> {
  return { cities: [] };
}

/**
 * Event registration. Nothing is sent in this copy, so it reports failure instead of
 * telling the visitor they are registered.
 */
export async function submitEventRegistration(_data: unknown): Promise<any> {
  return { ok: false, error: "Registration is not available on this copy of the site yet." };
}

/** Picks the India or rest-of-world id for a programme. */
export function pickProgramId(
  program: { id?: string; idInr?: string; idRow?: string },
  country: string | null | undefined,
) {
  return country === "IN"
    ? (program.idInr ?? program.idRow ?? program.id)
    : (program.idRow ?? program.idInr ?? program.id);
}
