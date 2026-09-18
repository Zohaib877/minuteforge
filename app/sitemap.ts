import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
  const pages = [
    "",
    "/visual-timer",
    "/pomodoro-timer",
    "/classroom-timer",
    "/presentation-timer",
    "/meeting-cost-calculator",
    "/timezone-overlap",
    "/blog/recurring-meeting-cost",
    "/about",
    "/privacy",
    "/terms",
    "/contact",
  ];
  return pages.map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date(),
    changeFrequency: p === "" ? "weekly" : "monthly",
    priority: p === "" ? 1 : 0.8,
  }));
}
