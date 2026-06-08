// ============================================================
// VERSE2IMPRESS — Core TypeScript Types
// Structured to match Stripe + Shopify API responses exactly
// ============================================================

// --- Product Types (mirrors Shopify Product API) ---

export interface ProductVariant {
  id: string;
  sku: string;
  title: string;
  price: number;
  compareAtPrice?: number;
  inventoryQuantity: number;
  selectedOptions: VariantOption[];
  // Stripe product ID for future integration
  stripeProductId?: string;
  stripePriceId?: string;
}

export interface VariantOption {
  name: string; // e.g. "Size", "Color"
  value: string; // e.g. "M", "Black"
}

export interface ProductOption {
  name: string;
  values: string[];
}

export interface ProductImage {
  id: string;
  url: string;
  altText: string;
  width: number;
  height: number;
}

export interface Product {
  id: string;
  handle: string; // URL slug
  title: string;
  description: string;
  descriptionHtml?: string;
  vendor: string;
  productType: string;
  tags: string[];
  category: ProductCategory;
  status: "active" | "draft" | "archived";
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  images: ProductImage[];
  variants: ProductVariant[];
  options: ProductOption[];
  priceRange: {
    minVariantPrice: number;
    maxVariantPrice: number;
  };
  compareAtPriceRange?: {
    minVariantPrice: number;
    maxVariantPrice: number;
  };
  totalInventory: number;
  // Stripe fields
  stripeProductId?: string;
  // Shopify fields
  shopifyProductId?: string;
  shopifyAdminId?: string;
  metafields?: Record<string, string>;
  scripture?: string;
  scriptureReference?: string;
}

export type ProductCategory =
  | "hoodies"
  | "tees"
  | "joggers"
  | "hats"
  | "accessories"
  | "outerwear";

// --- Cart Types ---

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  currency: string;
  createdAt: string;
  updatedAt: string;
}

// --- Wishlist Types ---

export interface WishlistItem {
  productId: string;
  variantId?: string;
  addedAt: string;
}

// --- Order Types (Stripe-ready) ---

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone?: string;
}

export interface CheckoutFormData {
  email: string;
  shipping: ShippingAddress;
  billing?: ShippingAddress;
  sameAsBilling: boolean;
  // Stripe payment intent ID (future integration)
  paymentIntentId?: string;
}

// --- Blog / Journal Types ---

export interface BlogPost {
  id: string;
  handle: string;
  title: string;
  excerpt: string;
  content: string;
  contentHtml?: string;
  author: string;
  authorAvatar?: string;
  category: BlogCategory;
  tags: string[];
  featuredImage: string;
  publishedAt: string;
  readTime: number; // minutes
}

export type BlogCategory =
  | "faith"
  | "inspiration"
  | "lifestyle"
  | "scripture";

// --- Testimonial Types ---

export interface Testimonial {
  id: string;
  name: string;
  handle?: string; // social handle
  avatar?: string;
  rating: number;
  review: string;
  productId?: string;
  productTitle?: string;
  verifiedPurchase: boolean;
  createdAt: string;
}

// --- FAQ Types ---

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

// --- Scripture Types ---

export interface Scripture {
  id: string;
  verse: string;
  reference: string;
  translation: string;
  theme?: string;
}

// --- Filter & Sort Types ---

export interface ProductFilters {
  categories: ProductCategory[];
  sizes: string[];
  colors: string[];
  priceRange: [number, number];
  inStock: boolean;
}

export type SortOption =
  | "newest"
  | "price-asc"
  | "price-desc"
  | "featured"
  | "bestselling";

// --- API Response Types (mirrors Shopify GraphQL) ---

export interface ShopifyProductsResponse {
  products: {
    edges: Array<{
      node: Product;
      cursor: string;
    }>;
    pageInfo: {
      hasNextPage: boolean;
      hasPreviousPage: boolean;
    };
  };
}

// --- Stripe Types (for future integration) ---

export interface StripeLineItem {
  price: string; // Stripe price ID
  quantity: number;
}

export interface StripeCheckoutSession {
  id: string;
  url: string;
  lineItems: StripeLineItem[];
  customerEmail: string;
  shippingAddress?: ShippingAddress;
}

// --- Site Config Types ---

export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  links: {
    twitter: string;
    instagram: string;
    facebook: string;
    tiktok: string;
  };
  navigation: NavLink[];
}
