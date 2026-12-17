import type { MetadataRoute } from "next";
import { party } from "./_lib/party";
import { siteUrl } from "./_lib/site";

/**
 * Lists the public invitation for search engines when indexing is allowed.
 * Personal guest links are never listed.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!party.allowSearchIndexing) return [];
  return [{ url: siteUrl, changeFrequency: "weekly", priority: 1 }];
}
