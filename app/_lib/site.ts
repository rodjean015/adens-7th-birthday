import { ordinal, party } from "./party";

/** The invitation's public address. */
const PUBLIC_URL = "https://you-are-invited-iota.vercel.app";

/**
 * Base for absolute link-preview URLs. Always the public address, so links
 * shared from preview deployments or local builds still point at the live
 * invitation. Set NEXT_PUBLIC_SITE_URL to override (e.g. a custom domain).
 */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? PUBLIC_URL;

const occasion = `${party.celebrant}'s ${ordinal(party.age)} Birthday Party`;
const when = `${party.dateLabel}, ${party.timeLabel}, in ${party.address}`;

/** Copy for page metadata and link previews, optionally addressed to one guest. */
export function shareCopy(guestName?: string) {
  if (guestName) {
    return {
      title: `${guestName}, you're invited! ${occasion}`,
      description: `Hi ${guestName}! Join us for ${party.celebrant}'s ${ordinal(party.age)} birthday on ${when}. Tap to see the details and RSVP!`,
      imageAlt: `${guestName}, you're invited to ${occasion}`,
    };
  }
  return {
    title: `You're Invited! ${occasion}`,
    description: `Join us for ${party.celebrant}'s ${ordinal(party.age)} birthday on ${when}. Tap to see the details and RSVP!`,
    imageAlt: `You're invited to ${occasion}`,
  };
}

/** The generic (no guest) copy used by the home page. */
export const share = shareCopy();
