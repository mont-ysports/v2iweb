// ============================================================
// SHOPIFY STOREFRONT API — Ready for live connection
//
// To activate Shopify:
// 1. Add SHOPIFY_STORE_DOMAIN to .env (e.g., "your-store.myshopify.com")
// 2. Add SHOPIFY_STOREFRONT_ACCESS_TOKEN to .env
// 3. Uncomment the code below and replace mock data imports
// ============================================================

import type { Product } from "@/lib/types";

// ---- FUTURE SHOPIFY IMPLEMENTATION ----
// const SHOPIFY_DOMAIN = process.env.SHOPIFY_STORE_DOMAIN!;
// const SHOPIFY_TOKEN = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN!;
// const API_VERSION = "2024-10";
//
// async function shopifyFetch<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
//   const res = await fetch(`https://${SHOPIFY_DOMAIN}/api/${API_VERSION}/graphql.json`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       "X-Shopify-Storefront-Access-Token": SHOPIFY_TOKEN,
//     },
//     body: JSON.stringify({ query, variables }),
//     next: { revalidate: 60 },
//   });
//   const { data } = await res.json();
//   return data;
// }
//
// const PRODUCT_FRAGMENT = `
//   fragment ProductFragment on Product {
//     id
//     handle
//     title
//     description
//     vendor
//     productType
//     tags
//     createdAt
//     updatedAt
//     publishedAt
//     images(first: 10) {
//       edges { node { id url altText width height } }
//     }
//     variants(first: 20) {
//       edges {
//         node {
//           id
//           sku
//           title
//           priceV2 { amount currencyCode }
//           compareAtPriceV2 { amount currencyCode }
//           quantityAvailable
//           selectedOptions { name value }
//         }
//       }
//     }
//     options { name values }
//     priceRange {
//       minVariantPrice { amount }
//       maxVariantPrice { amount }
//     }
//   }
// `;
//
// export async function getShopifyProducts(): Promise<Product[]> {
//   const data = await shopifyFetch<ShopifyProductsResponse>(`
//     query getProducts {
//       products(first: 50) {
//         edges { node { ...ProductFragment } }
//       }
//     }
//     ${PRODUCT_FRAGMENT}
//   `);
//   return data.products.edges.map(({ node }) => normalizeShopifyProduct(node));
// }
//
// function normalizeShopifyProduct(shopifyProduct: ShopifyProduct): Product {
//   // Map Shopify fields to our Product type
//   // ...
// }

// ---- MOCK FALLBACK (used until Shopify is connected) ----

import { products } from "@/lib/data/products";

export async function getShopifyProducts(): Promise<Product[]> {
  // TODO: Replace with actual Shopify Storefront API call
  return products;
}

export async function getShopifyProductByHandle(handle: string): Promise<Product | undefined> {
  // TODO: Replace with Shopify product query by handle
  return products.find((p) => p.handle === handle);
}

export async function getShopifyProductsByCollection(
  collectionHandle: string
): Promise<Product[]> {
  // TODO: Replace with Shopify collection query
  return products.filter((p) => p.category === collectionHandle);
}
