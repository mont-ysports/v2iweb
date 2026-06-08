"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";

const instagramPosts = [
  { id: 1, url: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=600&q=80", alt: "Faith streetwear look 1" },
  { id: 2, url: "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=600&q=80", alt: "V2I hoodie on location" },
  { id: 3, url: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&q=80", alt: "Community member styling V2I" },
  { id: 4, url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80", alt: "Faith Over Fear hoodie detail" },
  { id: 5, url: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=80", alt: "V2I tee in the city" },
  { id: 6, url: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=600&q=80", alt: "Verse2Impress community" },
];

export default function InstagramGallery() {
  return (
    <section className="py-20 lg:py-28 bg-brand-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="w-6 h-px bg-brand-gold" />
            <span className="font-montserrat text-xs font-semibold tracking-[0.3em] text-brand-gold uppercase">
              @verse2impress
            </span>
            <div className="w-6 h-px bg-brand-gold" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-montserrat text-3xl sm:text-4xl font-black text-brand-white uppercase tracking-tight mb-4"
          >
            Wear It. Share It.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-inter text-sm text-brand-white/50"
          >
            Tag us in your photos for a chance to be featured.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {instagramPosts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="relative aspect-square overflow-hidden group"
            >
              <Image
                src={post.url}
                alt={post.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-brand-black/0 group-hover:bg-brand-black/50 transition-colors duration-300 flex items-center justify-center">
                <Instagram
                  size={24}
                  className="text-brand-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-10"
        >
          <Link
            href="https://instagram.com/verse2impress"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-montserrat text-xs font-bold tracking-widest text-brand-white/60 hover:text-brand-gold uppercase transition-colors"
          >
            <Instagram size={14} />
            Follow on Instagram
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
