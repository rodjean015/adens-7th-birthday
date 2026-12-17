import { party } from "./party";

export type Guest = { name: string; slug: string };

/** "The Santos Family" -> "the-santos-family" (accents and symbols removed). */
export function slugify(name: string): string {
  return name
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const guests: Guest[] = party.guests.map((name) => ({ name, slug: slugify(name) }));

// Two guests sharing a link would see each other's name, so fail the build instead.
const seen = new Set<string>();
for (const g of guests) {
  if (!g.slug) throw new Error(`Guest name "${g.name}" has no letters or numbers to build a link from.`);
  if (seen.has(g.slug)) throw new Error(`Two guests would share the link /invite/${g.slug}. Make the names distinct.`);
  seen.add(g.slug);
}

export function findGuest(slug: string): Guest | undefined {
  return guests.find((g) => g.slug === slug);
}

export function guestPath(guest: Guest): string {
  return `/invite/${guest.slug}`;
}
