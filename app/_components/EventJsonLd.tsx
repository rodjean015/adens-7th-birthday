import { ordinal, party } from "../_lib/party";
import { share, siteUrl } from "../_lib/site";

/** Structured data so search engines can read the party as an event. */
export function EventJsonLd({ path = "/" }: { path?: string }) {
  const url = new URL(path, siteUrl).toString();
  const data = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `${party.celebrant}'s ${ordinal(party.age)} Birthday Party`,
    description: share.description,
    startDate: party.startsAt,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: [new URL("/opengraph-image", siteUrl).toString()],
    url,
    location: { "@type": "Place", name: party.venue, address: party.address },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
