import type { MetadataRoute } from "next";
import { party } from "./_lib/party";
import { siteUrl } from "./_lib/site";

/*
 * Crawlers may fetch the invitations, which link previews in chat apps need.
 * Whether search engines list them is decided by the pages' robots meta tag
 * (party.allowSearchIndexing). The host page is never crawled.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/guests" },
    sitemap: party.allowSearchIndexing ? new URL("/sitemap.xml", siteUrl).toString() : undefined,
  };
}
