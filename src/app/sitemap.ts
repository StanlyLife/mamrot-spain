import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{
    url: "https://www.carspamarbella.es/",
    changeFrequency: "yearly",
    priority: 1,
  }];
}
