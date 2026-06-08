"use client";

import { motion } from "framer-motion";
import { getFeaturedScripture } from "@/lib/data/verses";

export default function ScriptureSpotlight() {
  const scripture = getFeaturedScripture();

  return (
    <section className="py-24 lg:py-32 bg-brand-black relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 40px,
            rgba(201, 168, 106, 0.3) 40px,
            rgba(201, 168, 106, 0.3) 41px
          ), repeating-linear-gradient(
            90deg,
            transparent,
            transparent 40px,
            rgba(201, 168, 106, 0.3) 40px,
            rgba(201, 168, 106, 0.3) 41px
          )`
        }} />
      </div>

      {/* Gold accent lines */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-24 h-px bg-gradient-to-r from-transparent to-brand-gold/40" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-24 h-px bg-gradient-to-l from-transparent to-brand-gold/40" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-3">
            <div className="w-8 h-px bg-brand-gold/40" />
            <span className="font-montserrat text-xs font-semibold tracking-[0.3em] text-brand-gold/70 uppercase">
              Scripture of the Season
            </span>
            <div className="w-8 h-px bg-brand-gold/40" />
          </div>
        </motion.div>

        {/* Quote mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-brand-gold/10 font-montserrat text-[120px] leading-none font-black select-none -mb-8 relative z-0"
          aria-hidden="true"
        >
          &ldquo;
        </motion.div>

        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="relative z-10"
        >
          <p className="font-montserrat text-xl sm:text-2xl lg:text-3xl font-light text-brand-white leading-relaxed tracking-wide italic mb-8">
            {scripture.verse}
          </p>

          <footer>
            <cite className="not-italic">
              <span className="font-montserrat text-sm font-bold text-brand-gold tracking-widest uppercase">
                {scripture.reference}
              </span>
              <span className="mx-3 text-brand-white/20">·</span>
              <span className="font-inter text-xs text-brand-white/40">
                {scripture.translation}
              </span>
            </cite>
          </footer>
        </motion.blockquote>

        {/* Bottom decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-center gap-4 mt-12"
        >
          <div className="w-16 h-px bg-brand-gold/20" />
          <div className="w-2 h-2 bg-brand-gold/40 rotate-45" />
          <div className="w-16 h-px bg-brand-gold/20" />
        </motion.div>
      </div>
    </section>
  );
}
