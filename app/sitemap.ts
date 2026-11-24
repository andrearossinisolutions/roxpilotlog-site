import type { MetadataRoute } from "next";
import { site } from "@/lib/config";
import { updated } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: updated.home },
    { url: `${site.url}/campo-volo`, lastModified: updated.campoVolo },
    { url: `${site.url}/podcast`, lastModified: updated.podcast },
    { url: `${site.url}/podcast/ep-1-incidente-aereo-di-miami-una-lezione-per-noi-piccoli-piloti`, lastModified: updated.ep1 },
    { url: `${site.url}/podcast/ep-2-come-costruirsi-uno-stratux-economico`, lastModified: updated.ep2 },
  ];
}
