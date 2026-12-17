import { renderShareImage, shareImageSize } from "./_lib/shareImage";
import { share } from "./_lib/site";

/** Link-preview image for the general (no guest name) invitation. */
export const alt = share.imageAlt;
export const size = shareImageSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderShareImage();
}
