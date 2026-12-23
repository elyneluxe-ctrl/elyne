import type { MetadataRoute } from "next";

const BASE_URL = "https://elyneluxe.com";

const COLLECTION_HANDLES = [
  "emirati-thobes",
  "moroccan-thobes",
  "moroccan-hooded-thobes",
  "moroccan-thobes-without-hood",
  "moroccan-half-sleeve-thobes",
  "half-sleeve-thobes",
  "kids-thobes",
  "premium-thobes",
  "modern-thobes",
  "japanese-luxury-edition",
  "thasbih-ring",
  "headscarf",
  "men",
  "boys",
  "premium",
  "best-sellers",
  "new-arrivals",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${BASE_URL}/our-story`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const collectionRoutes: MetadataRoute.Sitemap = COLLECTION_HANDLES.map((handle) => ({
    url: `${BASE_URL}/collections/${handle}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...collectionRoutes];
}

