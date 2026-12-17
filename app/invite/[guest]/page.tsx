import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EventJsonLd } from "../../_components/EventJsonLd";
import { Invitation } from "../../_components/Invitation";
import { findGuest, guestPath, guests } from "../../_lib/guests";
import { party } from "../../_lib/party";
import { shareCopy } from "../../_lib/site";

/** One prerendered page per guest in party.ts. */
export async function generateStaticParams() {
  return guests.map((g) => ({ guest: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/invite/[guest]">): Promise<Metadata> {
  const guest = findGuest((await params).guest);
  if (!guest) return {};

  const copy = shareCopy(guest.name);
  const path = guestPath(guest);
  return {
    title: copy.title,
    description: copy.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: `${party.celebrant}'s Birthday`,
      title: copy.title,
      description: copy.description,
      locale: "en_PH",
    },
    twitter: { card: "summary_large_image", title: copy.title, description: copy.description },
  };
}

/** Shows the not-found page for links that aren't on the guest list. */
async function RequireGuest({ params }: { params: PageProps<"/invite/[guest]">["params"] }) {
  if (!findGuest((await params).guest)) notFound();
  return null;
}

/*
 * The URL is only read inside <Suspense> boundaries, so the rest of the
 * invitation stays in the shared, instantly navigable shell.
 */
export default function GuestInvitation({ params }: PageProps<"/invite/[guest]">) {
  const guestName = params.then(({ guest }) => findGuest(guest)?.name ?? null);

  return (
    <>
      <EventJsonLd />
      <Suspense fallback={null}>
        <RequireGuest params={params} />
      </Suspense>
      <Invitation guestName={guestName} />
    </>
  );
}
