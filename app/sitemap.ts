import type { MetadataRoute } from "next";
import { site } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/campo-volo`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/podcast/ep-1-incidente-aereo-di-miami-una-lezione-per-noi-piccoli-piloti`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/podcast/ep-2-come-costruirsi-uno-stratux-economico`, changeFrequency: "monthly", priority: 0.7 },
  ];
}
