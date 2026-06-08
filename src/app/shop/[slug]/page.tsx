import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products, getProductByHandle, getRelatedProducts } from "@/lib/data/products";
import { siteConfig } from "@/config/site";
import ProductDetailClient from "./ProductDetailClient";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.handle }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductByHandle(slug);
  if (!product) return {};

  return {
    title: product.title,
    description: product.description.slice(0, 160),
    openGraph: {
      title: `${product.title} | ${siteConfig.name}`,
      description: product.description.slice(0, 160),
      images: product.images[0]
        ? [{ url: product.images[0].url, width: 800, height: 1000, alt: product.images[0].altText }]
        : [],
    },
    other: {
      "product:price:amount": String(product.priceRange.minVariantPrice / 100),
      "product:price:currency": "USD",
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductByHandle(slug);

  if (!product) notFound();

  const related = getRelatedProducts(product, 4);

  return <ProductDetailClient product={product} related={related} />;
}
