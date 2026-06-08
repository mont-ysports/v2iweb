import type { SiteConfig } from "@/lib/types";

export const siteConfig: SiteConfig = {
  name: "Verse2Impress",
  description:
    "Premium faith-inspired streetwear rooted in Scripture and designed for everyday influence. Wear the Word. Live the Verse.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://verse2impress.com",
  ogImage: "/images/og-image.jpg",
  links: {
    twitter: "https://twitter.com/verse2impress",
    instagram: "https://instagram.com/verse2impress",
    facebook: "https://facebook.com/verse2impress",
    tiktok: "https://tiktok.com/@verse2impress",
  },
  navigation: [
    { label: "Shop", href: "/shop" },
    {
      label: "Collections",
      href: "/shop",
      children: [
        { label: "Hoodies", href: "/shop?category=hoodies" },
        { label: "Tees", href: "/shop?category=tees" },
        { label: "Joggers", href: "/shop?category=joggers" },
        { label: "Hats", href: "/shop?category=hats" },
        { label: "Accessories", href: "/shop?category=accessories" },
      ],
    },
    { label: "About", href: "/about" },
    { label: "Journal", href: "/journal" },
    { label: "Contact", href: "/contact" },
  ],
};
