import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import FeaturedCollection from "@/components/home/FeaturedCollection";
import BrandMission from "@/components/home/BrandMission";
import ScriptureSpotlight from "@/components/home/ScriptureSpotlight";
import Testimonials from "@/components/home/Testimonials";
import InstagramGallery from "@/components/home/InstagramGallery";
import Newsletter from "@/components/home/Newsletter";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `${siteConfig.name} — Wear the Word. Live the Verse.`,
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.name} — Wear the Word. Live the Verse.`,
    description: siteConfig.description,
    url: siteConfig.url,
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCollection />
      <BrandMission />
      <ScriptureSpotlight />
      <Testimonials />
      <InstagramGallery />
      <Newsletter />
    </>
  );
}
