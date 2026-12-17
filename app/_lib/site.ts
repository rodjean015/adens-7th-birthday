import { ordinal, party } from "./party";

/**
 * Public address of the site, needed for absolute link-preview URLs.
 * Set NEXT_PUBLIC_SITE_URL when deploying anywhere other than Vercel.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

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
