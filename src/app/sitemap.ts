import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { shopifyFetch } from "@/lib/shopify";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/our-story`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/size-guide`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/guides/kandura-vs-thobe`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/shipping`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/returns`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/privacy-policy`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/terms`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.4 },
  ];

  const data = await shopifyFetch<{
    products: { edges: Array<{ node: { handle: string; updatedAt?: string } }> };
    collections: {
      edges: Array<{
        node: { handle: string; products: { edges: Array<{ node: { id: string } }> } };
      }>;
    };
  }>({
    query: `
      query SitemapData {
        products(first: 100) {
          edges {
            node {
              handle
              updatedAt
            }
          }
        }
        collections(first: 50) {
          edges {
            node {
              handle
              products(first: 1) {
                edges {
                  node {
                    id
                  }
                }
              }
            }
          }
        }
      }
    `,
  });

  const productRoutes: MetadataRoute.Sitemap = (data?.products?.edges || []).map(({ node }) => ({
    url: `${SITE_URL}/products/${node.handle}`,
    lastModified: node.updatedAt ? new Date(node.updatedAt) : new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const liveCollectionHandles = new Set<string>(["men", "best-sellers", "headscarf"]);
  for (const { node } of data?.collections?.edges || []) {
    if (node.products.edges.length > 0) {
      liveCollectionHandles.add(node.handle);
    }
  }

  const collectionRoutes: MetadataRoute.Sitemap = Array.from(liveCollectionHandles).map((handle) => ({
    url: `${SITE_URL}/collections/${handle}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...collectionRoutes, ...productRoutes];
}
