import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://nutritionkingdom.club";
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/menu`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/protein-shakes`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/loaded-teas`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/acai-bowls`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/protein-waffles`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.7 },
  ];
}

