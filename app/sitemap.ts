import type { MetadataRoute } from "next";

const SITE_URL = "https://ravikumarroy.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
