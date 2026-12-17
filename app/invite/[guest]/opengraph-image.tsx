import { findGuest, guests } from "../../_lib/guests";
import { renderShareImage, shareImageSize } from "../../_lib/shareImage";
import { share } from "../../_lib/site";

/** Link-preview image that greets the guest by name. */
export const alt = share.imageAlt;
export const size = shareImageSize;
export const contentType = "image/png";

/** Render every guest's preview at build time. */
export async function generateStaticParams() {
  return guests.map((g) => ({ guest: g.slug }));
}

export default async function GuestOpenGraphImage({ params }: { params: Promise<{ guest: string }> }) {
  const guest = findGuest((await params).guest);
  return renderShareImage(guest?.name);
}
