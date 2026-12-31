import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"

/**
 * When each page's content last changed. Bump the date when you edit the page:
 * a lastmod that moves on every build tells search engines nothing.
 * /thanks is noindex and stays out of the sitemap.
 */
const CHANGED = {
  home: new Date("2026-12-01"),
  about: new Date("2026-12-01"),
  open: new Date("2026-12-01"),
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: CHANGED.home,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: CHANGED.about,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/open`,
      lastModified: CHANGED.open,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ]
}
