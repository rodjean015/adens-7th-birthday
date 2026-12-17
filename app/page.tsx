import { Invitation } from "./_components/Invitation";
import { ordinal, party } from "./_lib/party";
import { share, siteUrl } from "./_lib/site";

/** Structured data so search engines can read the party as an event. */
const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: `${party.celebrant}'s ${ordinal(party.age)} Birthday Party`,
  description: share.description,
  startDate: party.startsAt,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  image: [new URL("/opengraph-image", siteUrl).toString()],
  url: siteUrl,
  location: {
    "@type": "Place",
    name: party.venue,
    address: party.address,
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd).replace(/</g, "\\u003c") }}
      />
      <Invitation />
    </>
  );
}
