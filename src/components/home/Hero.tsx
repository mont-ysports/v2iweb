"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-brand-black">
      {/* Background Image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1618517351616-38fb9c5210c6?w=1800&q=80)",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black/60 via-transparent to-transparent" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-1/4 w-px h-40 bg-brand-gold/20" />
      <div className="absolute bottom-1/3 right-1/3 w-40 h-px bg-brand-gold/20" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-8 h-px bg-brand-gold" />
            <span className="font-montserrat text-xs font-semibold tracking-[0.3em] text-brand-gold uppercase">
              Faith-Inspired Streetwear
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-montserrat text-6xl sm:text-7xl lg:text-8xl font-black text-brand-white leading-none mb-6 tracking-tight"
          >
            Wear
            <br />
            <span className="gold-text">the Word.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="font-inter text-lg text-brand-white/60 leading-relaxed mb-10 max-w-md"
          >
            Premium faith-inspired apparel rooted in Scripture and designed for everyday influence.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-brand-gold text-brand-black font-montserrat text-xs font-bold tracking-widest uppercase px-8 py-4 hover:bg-brand-gold-light transition-colors"
            >
              Shop Collection
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 border border-brand-white/30 text-brand-white font-montserrat text-xs font-bold tracking-widest uppercase px-8 py-4 hover:border-brand-gold hover:text-brand-gold transition-colors"
            >
              Our Story
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex gap-12 mt-16 pt-12 border-t border-white/10"
          >
            {[
              { value: "12+", label: "Collections" },
              { value: "5K+", label: "Believers Wearing" },
              { value: "100%", label: "Premium Quality" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-montserrat text-2xl font-black text-brand-gold">
                  {stat.value}
                </p>
                <p className="font-inter text-xs text-brand-white/40 tracking-widest uppercase mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-black to-transparent" />
    </section>
  );
}
