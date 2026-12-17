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

/** Copy shared by the page metadata and the link-preview image. */
export const share = {
  title: `You're Invited! ${party.celebrant}'s ${ordinal(party.age)} Birthday Party`,
  description: `Join us for ${party.celebrant}'s ${ordinal(party.age)} birthday on ${party.dateLabel}, ${party.timeLabel}, in ${party.address}. Tap to see the details and RSVP!`,
  imageAlt: `You're invited to ${party.celebrant}'s ${ordinal(party.age)} birthday party`,
};
