export interface SelectedOption {
  name: string;
  value: string;
}

export interface ProductOption {
  name: string;
  values: string[];
}

export interface ProductVariant {
  id: string;
  title: string;
  price: {
    amount: string;
    currencyCode: string;
  };
  availableForSale: boolean;
  quantityAvailable?: number | null;
  selectedOptions?: SelectedOption[];
  image?: ProductImage;
}

export interface ProductImage {
  url: string;
  altText?: string;
  width?: number;
  height?: number;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  description: string;
  price: {
    amount: string;
    currencyCode: string;
  };
  compareAtPrice?: {
    amount: string;
    currencyCode: string;
  };
  featuredImage: ProductImage;
  images: ProductImage[];
  variants: ProductVariant[];
  options?: ProductOption[];
  availableForSale: boolean;
  category?: 'men' | 'boys' | 'bestsellers' | 'kids' | 'premium';
  availableSizes?: string[];
}

export interface CartLine {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    title: string;
    product: {
      title: string;
      handle: string;
      featuredImage: ProductImage;
    };
    price: {
      amount: string;
      currencyCode: string;
    };
  };
}

export interface Cart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  lines: CartLine[];
  cost: {
    subtotalAmount: {
      amount: string;
      currencyCode: string;
    };
    totalAmount: {
      amount: string;
      currencyCode: string;
    };
  };
}

// Default luxury Men's Kandura collection matching the homepage reference
export const MOCK_PRODUCTS: Product[] = [
  {
    id: "elyne-prod-01",
    handle: "classic-white-kandura",
    title: "Classic White Thobe",
    description: "Tailored to immaculate standards from crisp breathable Zibda crepe fabric. Features traditional Emirati single-stitch placket and signature understated drape.",
    price: {
      amount: "599",
      currencyCode: "AED"
    },
    featuredImage: {
      url: "/images/product-classic-white.webp",
      altText: "Classic White Thobe - Emirati Menswear",
      width: 600,
      height: 750
    },
    images: [
      { url: "/images/product-classic-white.webp", altText: "Classic White Thobe - Front Studio View" },
      { url: "/images/story-philosophy-collar-hq.jpg", altText: "Collar & Single-Needle Precision Stitching Detail" },
      { url: "/images/craft-fabric.webp", altText: "Zibda Zibda Crepe Textile Weave" },
      { url: "/images/story-hero-model-hq.jpg", altText: "Editorial Campaign Drape & Silhouette" }
    ],
    availableForSale: true,
    category: "bestsellers",
    availableSizes: ["52", "54", "56", "58", "60", "62"],
    variants: [
      { id: "var-cw-52", title: "Size 52", price: { amount: "599", currencyCode: "AED" }, availableForSale: true },
      { id: "var-cw-54", title: "Size 54", price: { amount: "599", currencyCode: "AED" }, availableForSale: true },
      { id: "var-cw-56", title: "Size 56", price: { amount: "599", currencyCode: "AED" }, availableForSale: true },
      { id: "var-cw-58", title: "Size 58", price: { amount: "599", currencyCode: "AED" }, availableForSale: true },
      { id: "var-cw-60", title: "Size 60", price: { amount: "599", currencyCode: "AED" }, availableForSale: true },
      { id: "var-cw-62", title: "Size 62", price: { amount: "599", currencyCode: "AED" }, availableForSale: true }
    ]
  },
  {
    id: "elyne-prod-02",
    handle: "sand-beige-kandura",
    title: "Sand Beige Thobe",
    description: "Evoking the warm tones of the Arabian desert dunes. Crafted from lightweight premium textured poly-wool blend with hand-finished collar detailing.",
    price: {
      amount: "649",
      currencyCode: "AED"
    },
    featuredImage: {
      url: "/images/product-sand-beige.webp",
      altText: "Sand Beige Thobe - Emirati Menswear",
      width: 600,
      height: 750
    },
    images: [
      { url: "/images/product-sand-beige.webp", altText: "Sand Beige Thobe - Front View" },
      { url: "/images/kids-beige-collar-detail.jpg", altText: "Desert Sand Braided Tassel & Collar Detail" },
      { url: "/images/campaign-banner-hq.jpg", altText: "Desert Dune Architectural Lighting" }
    ],
    availableForSale: true,
    category: "bestsellers",
    availableSizes: ["52", "54", "56", "58", "60", "62"],
    variants: [
      { id: "var-sb-52", title: "Size 52", price: { amount: "649", currencyCode: "AED" }, availableForSale: true },
      { id: "var-sb-54", title: "Size 54", price: { amount: "649", currencyCode: "AED" }, availableForSale: true },
      { id: "var-sb-56", title: "Size 56", price: { amount: "649", currencyCode: "AED" }, availableForSale: true },
      { id: "var-sb-58", title: "Size 58", price: { amount: "649", currencyCode: "AED" }, availableForSale: true },
      { id: "var-sb-60", title: "Size 60", price: { amount: "649", currencyCode: "AED" }, availableForSale: true },
      { id: "var-sb-62", title: "Size 62", price: { amount: "649", currencyCode: "AED" }, availableForSale: true }
    ]
  },
  {
    id: "elyne-prod-03",
    handle: "forest-green-kandura",
    title: "Forest Green Thobe",
    description: "The signature ELYNE LUXE hue. A deep, distinguished forest green woven from high-twist luxury Zibda yarns with immaculate French seam finishing.",
    price: {
      amount: "649",
      currencyCode: "AED"
    },
    featuredImage: {
      url: "/images/product-forest-green.webp",
      altText: "Forest Green Thobe - Signature ELYNE LUXE Collection",
      width: 600,
      height: 750
    },
    images: [
      { url: "/images/product-forest-green.webp", altText: "Forest Green Thobe - Front View" },
      { url: "/images/kids-forest-green.jpg", altText: "Signature Forest Green Hue in Natural Light" },
      { url: "/images/craft-stitching.webp", altText: "French Seam Craftsmanship Detail" }
    ],
    availableForSale: true,
    category: "bestsellers",
    availableSizes: ["52", "54", "56", "58", "60", "62"],
    variants: [
      { id: "var-fg-52", title: "Size 52", price: { amount: "649", currencyCode: "AED" }, availableForSale: true },
      { id: "var-fg-54", title: "Size 54", price: { amount: "649", currencyCode: "AED" }, availableForSale: true },
      { id: "var-fg-56", title: "Size 56", price: { amount: "649", currencyCode: "AED" }, availableForSale: true },
      { id: "var-fg-58", title: "Size 58", price: { amount: "649", currencyCode: "AED" }, availableForSale: true },
      { id: "var-fg-60", title: "Size 60", price: { amount: "649", currencyCode: "AED" }, availableForSale: true },
      { id: "var-fg-62", title: "Size 62", price: { amount: "649", currencyCode: "AED" }, availableForSale: true }
    ]
  },
  {
    id: "elyne-prod-04",
    handle: "premium-white-kandura",
    title: "Premium White Thobe",
    description: "The pinnacle of Emirati bespoke elegance. Ultra-fine Zibda twill weave, subtle hand-pressed cuffs, and mother-of-pearl buttons.",
    price: {
      amount: "699",
      currencyCode: "AED"
    },
    featuredImage: {
      url: "/images/product-premium-white.webp",
      altText: "Premium White Thobe - Bespoke Craftsmanship",
      width: 600,
      height: 750
    },
    images: [
      { url: "/images/product-premium-white.webp", altText: "Premium White Thobe Front View" },
      { url: "/images/story-philosophy-collar-hq.jpg", altText: "Master Tailored Stand Collar Detail" },
      { url: "/images/craft-cuff.webp", altText: "Mother-of-Pearl Cuff Finish" },
      { url: "/images/craft-fabric.webp", altText: "Zibda Twill Texture" }
    ],
    availableForSale: true,
    category: "premium",
    availableSizes: ["52", "54", "56", "58", "60", "62"],
    variants: [
      { id: "var-pw-52", title: "Size 52", price: { amount: "699", currencyCode: "AED" }, availableForSale: true },
      { id: "var-pw-54", title: "Size 54", price: { amount: "699", currencyCode: "AED" }, availableForSale: true },
      { id: "var-pw-56", title: "Size 56", price: { amount: "699", currencyCode: "AED" }, availableForSale: true },
      { id: "var-pw-58", title: "Size 58", price: { amount: "699", currencyCode: "AED" }, availableForSale: true },
      { id: "var-pw-60", title: "Size 60", price: { amount: "699", currencyCode: "AED" }, availableForSale: true },
      { id: "var-pw-62", title: "Size 62", price: { amount: "699", currencyCode: "AED" }, availableForSale: true }
    ]
  },
  {
    id: "elyne-prod-05",
    handle: "royal-imperial-gold-kandura",
    title: "Royal Imperial Kandura",
    description: "Couture-tier limited edition kandura. Tailored with gold-thread inner collar embroidery, bespoke Zibda silk-cotton blend, and precision hand-crafted Tarboosh.",
    price: {
      amount: "899",
      currencyCode: "AED"
    },
    featuredImage: {
      url: "/images/collection-men-luxury.jpg",
      altText: "Royal Imperial Kandura - ELYNE LUXE Haute Couture",
      width: 600,
      height: 750
    },
    images: [
      { url: "/images/collection-men-luxury.jpg", altText: "Royal Imperial Kandura Editorial View" },
      { url: "/images/craft-collar-hq.jpg", altText: "Couture Stand Collar & Gold Detailing" },
      { url: "/images/craft-stitching-hq.jpg", altText: "Master Tailoring Stitches" }
    ],
    availableForSale: true,
    category: "premium",
    availableSizes: ["52", "54", "56", "58", "60", "62"],
    variants: [
      { id: "var-ri-52", title: "Size 52", price: { amount: "899", currencyCode: "AED" }, availableForSale: true },
      { id: "var-ri-54", title: "Size 54", price: { amount: "899", currencyCode: "AED" }, availableForSale: true },
      { id: "var-ri-56", title: "Size 56", price: { amount: "899", currencyCode: "AED" }, availableForSale: true },
      { id: "var-ri-58", title: "Size 58", price: { amount: "899", currencyCode: "AED" }, availableForSale: true },
      { id: "var-ri-60", title: "Size 60", price: { amount: "899", currencyCode: "AED" }, availableForSale: true },
      { id: "var-ri-62", title: "Size 62", price: { amount: "899", currencyCode: "AED" }, availableForSale: true }
    ]
  }
];

// Dedicated Kids Thobes Collection matching Shopify 'kids-thobes' collection
export const MOCK_KIDS_PRODUCTS: Product[] = [
  {
    id: "elyne-kids-01",
    handle: "junior-classic-white-kandura",
    title: "Junior Classic White Kandura",
    description: "Designed for young gentlemen with the same artisanal craftsmanship as our adult bespoke thobes. Breathable Zibda cotton-crepe with reinforced seams for easy movement and lasting elegance.",
    price: {
      amount: "399",
      currencyCode: "AED"
    },
    featuredImage: {
      url: "/images/kids-classic-white.jpg",
      altText: "Junior Classic White Kandura for Boys",
      width: 600,
      height: 800
    },
    images: [
      { url: "/images/kids-classic-white.jpg", altText: "Junior Classic White Kandura - Front Full Portrait" },
      { url: "/images/kids-white-collar-detail.jpg", altText: "Hand-Braided Tarboosh Tassel & Collar Placket" },
      { url: "/images/kids-white-side-lifestyle.jpg", altText: "Architectural Boutique Lifestyle Angle" },
      { url: "/images/kids-white-fabric-texture.jpg", altText: "Ultra-Soft Zibda Zibda Weave & Hemming" }
    ],
    availableForSale: true,
    category: "kids",
    availableSizes: ["34", "36", "38", "40", "42", "44", "46", "48"],
    variants: [
      { id: "var-kw-34", title: "Size 34", price: { amount: "399", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kw-36", title: "Size 36", price: { amount: "399", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kw-38", title: "Size 38", price: { amount: "399", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kw-40", title: "Size 40", price: { amount: "399", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kw-42", title: "Size 42", price: { amount: "399", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kw-44", title: "Size 44", price: { amount: "399", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kw-46", title: "Size 46", price: { amount: "399", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kw-48", title: "Size 48", price: { amount: "399", currencyCode: "AED" }, availableForSale: true }
    ]
  },
  {
    id: "elyne-kids-02",
    handle: "junior-sand-beige-kandura",
    title: "Junior Sand Beige Kandura",
    description: "A refined desert sand tone tailored for everyday prestige and festive occasions. Soft touch finish, hand-pressed collar, and signature tassel detailing.",
    price: {
      amount: "449",
      currencyCode: "AED"
    },
    featuredImage: {
      url: "/images/kids-sand-beige.jpg",
      altText: "Junior Sand Beige Kandura for Boys",
      width: 600,
      height: 800
    },
    images: [
      { url: "/images/kids-sand-beige.jpg", altText: "Junior Sand Beige Kandura - Front Full Portrait" },
      { url: "/images/kids-beige-collar-detail.jpg", altText: "Desert Sand Braided Tarboosh & Collar Placket" },
      { url: "/images/collection-boys-luxury.jpg", altText: "Boys Luxury Collection Lifestyle" }
    ],
    availableForSale: true,
    category: "kids",
    availableSizes: ["34", "36", "38", "40", "42", "44", "46", "48"],
    variants: [
      { id: "var-kb-34", title: "Size 34", price: { amount: "449", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kb-36", title: "Size 36", price: { amount: "449", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kb-38", title: "Size 38", price: { amount: "449", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kb-40", title: "Size 40", price: { amount: "449", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kb-42", title: "Size 42", price: { amount: "449", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kb-44", title: "Size 44", price: { amount: "449", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kb-46", title: "Size 46", price: { amount: "449", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kb-48", title: "Size 48", price: { amount: "449", currencyCode: "AED" }, availableForSale: true }
    ]
  },
  {
    id: "elyne-kids-03",
    handle: "junior-forest-green-kandura",
    title: "Junior Forest Green Kandura",
    description: "ELYNE LUXE's iconic forest green hue, scaled for the next generation. Superior drape, wrinkle-resistant luxury weave, and elegant minimalist finishing.",
    price: {
      amount: "449",
      currencyCode: "AED"
    },
    featuredImage: {
      url: "/images/kids-forest-green.jpg",
      altText: "Junior Forest Green Kandura for Boys",
      width: 600,
      height: 800
    },
    images: [
      { url: "/images/kids-forest-green.jpg", altText: "Junior Forest Green Kandura - Front Full Portrait" },
      { url: "/images/craft-stitching.webp", altText: "French Seam Craftsmanship Detail" },
      { url: "/images/craft-fabric.webp", altText: "Silky Zibda Breathable Weave" }
    ],
    availableForSale: true,
    category: "kids",
    availableSizes: ["34", "36", "38", "40", "42", "44", "46", "48"],
    variants: [
      { id: "var-kg-34", title: "Size 34", price: { amount: "449", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kg-36", title: "Size 36", price: { amount: "449", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kg-38", title: "Size 38", price: { amount: "449", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kg-40", title: "Size 40", price: { amount: "449", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kg-42", title: "Size 42", price: { amount: "449", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kg-44", title: "Size 44", price: { amount: "449", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kg-46", title: "Size 46", price: { amount: "449", currencyCode: "AED" }, availableForSale: true },
      { id: "var-kg-48", title: "Size 48", price: { amount: "449", currencyCode: "AED" }, availableForSale: true }
    ]
  }
];

const SHOPIFY_GRAPHQL_ENDPOINT = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN
  ? `https://${process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN}/api/2024-01/graphql.json`
  : "";

const SHOPIFY_ACCESS_TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || "";

/**
 * Execute a GraphQL query against the Shopify Storefront API
 */
export async function shopifyFetch<T>({
  query,
  variables
}: {
  query: string;
  variables?: Record<string, unknown>;
}): Promise<T | null> {
  if (!SHOPIFY_GRAPHQL_ENDPOINT || !SHOPIFY_ACCESS_TOKEN) {
    return null;
  }

  try {
    const res = await fetch(SHOPIFY_GRAPHQL_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": SHOPIFY_ACCESS_TOKEN
      },
      body: JSON.stringify({ query, variables }),
      cache: "no-store"
    });

    if (!res.ok) {
      console.warn(`Shopify fetch failed: ${res.statusText}`);
      return null;
    }

    const json = await res.json();
    if (json.errors) {
      console.warn("Shopify GraphQL errors:", json.errors);
      return null;
    }

    return json.data as T;
  } catch (error) {
    console.warn("Shopify request error:", error);
    return null;
  }
}

/**
 * Fetch products dynamically from Shopify collection by handle with fallback
 */
export async function getCollectionProducts(collectionHandle: string): Promise<Product[]> {
  const query = `
    query GetCollectionProducts($handle: String!) {
      collection(handle: $handle) {
        id
        title
        handle
        products(first: 12) {
          edges {
            node {
              id
              handle
              title
              description
              availableForSale
              priceRange {
                minVariantPrice {
                  amount
                  currencyCode
                }
              }
              images(first: 2) {
                edges {
                  node {
                    url
                    altText
                    width
                    height
                  }
                }
              }
              variants(first: 12) {
                edges {
                  node {
                    id
                    title
                    availableForSale
                    price {
                      amount
                      currencyCode
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  `;

  interface CollectionResponse {
    collection: {
      id: string;
      title: string;
      handle: string;
      products: {
        edges: Array<{
          node: {
            id: string;
            handle: string;
            title: string;
            description: string;
            availableForSale: boolean;
            priceRange: {
              minVariantPrice: {
                amount: string;
                currencyCode: string;
              };
            };
            images: {
              edges: Array<{
                node: {
                  url: string;
                  altText: string;
                  width: number;
                  height: number;
                };
              }>;
            };
            variants: {
              edges: Array<{
                node: {
                  id: string;
                  title: string;
                  availableForSale: boolean;
                  price: {
                    amount: string;
                    currencyCode: string;
                  };
                };
              }>;
            };
          };
        }>;
      };
    } | null;
  }

  let data = await shopifyFetch<CollectionResponse>({
    query,
    variables: { handle: collectionHandle }
  });

  if (
    collectionHandle === "father-and-son" &&
    (!data?.collection?.products?.edges || data.collection.products.edges.length === 0)
  ) {
    for (const altHandle of ["father-son", "father-and-son-collection", "father-son-collection"]) {
      const altData = await shopifyFetch<CollectionResponse>({
        query,
        variables: { handle: altHandle }
      });
      if (altData?.collection?.products?.edges && altData.collection.products.edges.length > 0) {
        data = altData;
        break;
      }
    }
  }

  if (data?.collection?.products?.edges && data.collection.products.edges.length > 0) {
    return data.collection.products.edges.map(({ node }) => ({
      id: node.id,
      handle: node.handle,
      title: node.title,
      description: node.description,
      availableForSale: node.availableForSale,
      price: {
        amount: Math.round(parseFloat(node.priceRange.minVariantPrice.amount)).toString(),
        currencyCode: node.priceRange.minVariantPrice.currencyCode || "AED"
      },
      featuredImage: (() => {
        const img =
          (node.title.toLowerCase().includes("double") && node.images.edges[1]?.node) ||
          node.images.edges[0]?.node;
        return {
          url: img?.url || "/images/product-classic-white.webp",
          altText: img?.altText || node.title,
          width: img?.width || 600,
          height: img?.height || 750
        };
      })(),
      images: node.images.edges.map(img => ({
        url: img.node.url,
        altText: img.node.altText
      })),
      variants: node.variants.edges.map(v => ({
        id: v.node.id,
        title: v.node.title,
        availableForSale: v.node.availableForSale,
        price: {
          amount: Math.round(parseFloat(v.node.price.amount)).toString(),
          currencyCode: v.node.price.currencyCode || "AED"
        }
      })),
      availableSizes: node.variants.edges.map(v => v.node.title.replace("Size ", ""))
    }));
  }

  // If "boys" collection doesn't exist in Shopify, fetch "kids-thobes"
  if (collectionHandle === "boys") {
    return getCollectionProducts("kids-thobes");
  }

  // If "best-sellers" collection doesn't exist in Shopify, fetch live men's products
  if (collectionHandle === "best-sellers") {
    return getCollectionProducts("men");
  }

  // If "men" or "headscarf" collection doesn't exist or is empty in Shopify, fetch all live products and filter
  if (collectionHandle === "men" || collectionHandle === "headscarf") {
    const allProductsQuery = `
      query GetAllProducts {
        kidsCollection: collection(handle: "kids-thobes") {
          products(first: 50) {
            edges {
              node {
                id
              }
            }
          }
        }
        products(first: 50) {
          edges {
            node {
              id
              handle
              title
              description
              availableForSale
              priceRange {
                minVariantPrice {
                  amount
                  currencyCode
                }
              }
              images(first: 2) {
                edges {
                  node {
                    url
                    altText
                    width
                    height
                  }
                }
              }
              variants(first: 12) {
                edges {
                  node {
                    id
                    title
                    availableForSale
                    price {
                      amount
                      currencyCode
                    }
                  }
                }
              }
            }
          }
        }
      }
    `;
    const allData = await shopifyFetch<{
      kidsCollection?: {
        products: {
          edges: Array<{ node: { id: string } }>;
        };
      } | null;
      products: {
        edges: Array<{
          node: {
            id: string;
            handle: string;
            title: string;
            description: string;
            availableForSale: boolean;
            priceRange: { minVariantPrice: { amount: string; currencyCode: string } };
            images: { edges: Array<{ node: ProductImage }> };
            variants: { edges: Array<{ node: { id: string; title: string; availableForSale: boolean; price: { amount: string; currencyCode: string } } }> };
          };
        }>;
      };
    }>({ query: allProductsQuery });

    if (allData?.products?.edges?.length) {
      const kidsProductIds = new Set(
        (allData.kidsCollection?.products?.edges || []).map((e) => e.node.id)
      );
      return allData.products.edges
        .filter(({ node }) => {
          const text = `${node.title} ${node.handle}`.toLowerCase();
          if (collectionHandle === "headscarf") {
            return text.includes("scarf");
          }
          if (kidsProductIds.has(node.id)) {
            return false;
          }
          return !/\b(boy|boys|kid|kids)\b/.test(text);
        })
        .map(({ node }) => ({
        id: node.id,
        handle: node.handle,
        title: node.title,
        description: node.description,
        availableForSale: node.availableForSale,
        price: {
          amount: Math.round(parseFloat(node.priceRange.minVariantPrice.amount)).toString(),
          currencyCode: node.priceRange.minVariantPrice.currencyCode || "AED"
        },
        featuredImage:
          (node.title.toLowerCase().includes("double") && node.images.edges[1]?.node) ||
          node.images.edges[0]?.node || {
            url: "/images/product-classic-white.webp",
            altText: node.title
          },
        images: node.images.edges.map(img => img.node),
        variants: node.variants.edges.map(v => ({
          id: v.node.id,
          title: v.node.title,
          availableForSale: v.node.availableForSale,
          price: {
            amount: Math.round(parseFloat(v.node.price.amount)).toString(),
            currencyCode: v.node.price.currencyCode || "AED"
          }
        })),
        availableSizes: node.variants.edges.map(v => v.node.title.replace("Size ", ""))
      }));
    }
  }

  return [];
}

/**
 * Fetch Kids Collection products (for the dedicated Kids homepage section)
 */
export async function getKidsProducts(): Promise<Product[]> {
  return getCollectionProducts("kids-thobes");
}

/**
 * Fetch a single product by handle from Shopify or fallback mock catalog
 */
export async function getProductByHandle(handle: string): Promise<Product | null> {
  const query = `
    query GetProductByHandle($handle: String!) {
      product(handle: $handle) {
        id
        handle
        title
        description
        availableForSale
        options {
          name
          values
        }
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
        images(first: 10) {
          edges {
            node {
              url
              altText
              width
              height
            }
          }
        }
        variants(first: 250) {
          edges {
            node {
              id
              title
              availableForSale
              selectedOptions {
                name
                value
              }
              image {
                url
                altText
                width
                height
              }
              price {
                amount
                currencyCode
              }
            }
          }
        }
      }
    }
  `;

  interface ProductResponse {
    product: {
      id: string;
      handle: string;
      title: string;
      description: string;
      availableForSale: boolean;
      options: Array<{
        name: string;
        values: string[];
      }>;
      priceRange: {
        minVariantPrice: {
          amount: string;
          currencyCode: string;
        };
      };
      images: {
        edges: Array<{
          node: {
            url: string;
            altText: string;
            width: number;
            height: number;
          };
        }>;
      };
      variants: {
        edges: Array<{
          node: {
            id: string;
            title: string;
            availableForSale: boolean;
            selectedOptions: Array<{
              name: string;
              value: string;
            }>;
            image?: ProductImage;
            quantityAvailable?: number | null;
            price: {
              amount: string;
              currencyCode: string;
            };
          };
        }>;
      };
    } | null;
  }

  const data = await shopifyFetch<ProductResponse>({
    query,
    variables: { handle }
  });

  if (data?.product) {
    const p = data.product;
    return {
      id: p.id,
      handle: p.handle,
      title: p.title,
      description: p.description,
      availableForSale: p.availableForSale,
      price: {
        amount: Math.round(parseFloat(p.priceRange.minVariantPrice.amount)).toString(),
        currencyCode: p.priceRange.minVariantPrice.currencyCode || "AED"
      },
      featuredImage: {
        url: p.images.edges[0]?.node.url || "/images/product-classic-white.webp",
        altText: p.images.edges[0]?.node.altText || p.title,
        width: p.images.edges[0]?.node.width || 600,
        height: p.images.edges[0]?.node.height || 750
      },
      images: p.images.edges.map(img => ({
        url: img.node.url,
        altText: img.node.altText
      })),
      options: p.options.filter(opt => opt.name !== "Title" || opt.values.some(v => v !== "Default Title")),
      variants: p.variants.edges.map(v => ({
        id: v.node.id,
        title: v.node.title,
        availableForSale: v.node.availableForSale,
        quantityAvailable: v.node.quantityAvailable,
        selectedOptions: v.node.selectedOptions,
        image: v.node.image,
        price: {
          amount: Math.round(parseFloat(v.node.price.amount)).toString(),
          currencyCode: v.node.price.currencyCode || "AED"
        }
      })),
      availableSizes: p.variants.edges
        .map(v => v.node.title.replace("Size ", ""))
        .filter(t => t !== "Default Title")
    };
  }

  return null;
}

/**
 * Fetch Best Seller products dynamically from Shopify
 */
export async function getBestSellerProducts(): Promise<Product[]> {
  const bestSellers = await getCollectionProducts("best-sellers");
  const list = bestSellers.length > 0 ? bestSellers : await getCollectionProducts("men");
  return list.filter((p) => !`${p.title} ${p.handle}`.toLowerCase().includes("scarf"));
}

/**
 * Cart operations against Shopify Storefront API
 */
export async function createShopifyCart(
  lines: Array<{ merchandiseId: string; quantity: number }> = []
): Promise<Cart | null> {
  const query = `
    mutation cartCreate($input: CartInput) {
      cartCreate(input: $input) {
        cart {
          id
          checkoutUrl
          totalQuantity
          cost {
            subtotalAmount {
              amount
              currencyCode
            }
            totalAmount {
              amount
              currencyCode
            }
          }
          lines(first: 50) {
            edges {
              node {
                id
                quantity
                merchandise {
                  ... on ProductVariant {
                    id
                    title
                    price {
                      amount
                      currencyCode
                    }
                    product {
                      title
                      handle
                      featuredImage {
                        url
                        altText
                      }
                    }
                  }
                }
              }
            }
          }
        }
        userErrors {
          field
          message
        }
      }
    }
  `;

  // Filter out non-Shopify IDs (e.g. mock IDs like "var-cw-52")
  const validLines = lines.filter(l => l.merchandiseId && l.merchandiseId.startsWith("gid://shopify/ProductVariant/"));

  const variables = validLines.length > 0
    ? { input: { lines: validLines } }
    : { input: {} };

  interface CreateCartResponse {
    cartCreate: {
      cart: {
        id: string;
        checkoutUrl: string;
        totalQuantity: number;
        cost: {
          subtotalAmount: { amount: string; currencyCode: string };
          totalAmount: { amount: string; currencyCode: string };
        };
        lines: {
          edges: Array<{
            node: CartLine;
          }>;
        };
      };
      userErrors: Array<{ field: string; message: string }>;
    };
  }

  const res = await shopifyFetch<CreateCartResponse>({ query, variables });
  if (res?.cartCreate?.cart) {
    const c = res.cartCreate.cart;
    return {
      id: c.id,
      checkoutUrl: c.checkoutUrl,
      totalQuantity: c.totalQuantity,
      cost: c.cost,
      lines: c.lines.edges.map(e => e.node)
    };
  }
  return null;
}
