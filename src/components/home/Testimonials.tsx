"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/lib/data/testimonials";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section className="py-20 lg:py-28 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="w-6 h-px bg-brand-gold" />
            <span className="font-montserrat text-xs font-semibold tracking-[0.3em] text-brand-gold uppercase">
              Community
            </span>
            <div className="w-6 h-px bg-brand-gold" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-montserrat text-3xl sm:text-4xl font-black text-brand-white uppercase tracking-tight"
          >
            What the Community Says
          </motion.h2>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="border border-white/5 p-8 hover:border-brand-gold/20 transition-colors"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={12} fill="#C9A86A" className="text-brand-gold" />
                ))}
              </div>

              <p className="font-inter text-sm text-brand-white/70 leading-relaxed mb-6 italic">
                &ldquo;{t.review}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-8 h-8 rounded-full bg-brand-gold/20 flex items-center justify-center">
                  <span className="font-montserrat text-xs font-bold text-brand-gold">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-montserrat text-xs font-bold text-brand-white uppercase tracking-wide">
                    {t.name}
                  </p>
                  {t.handle && (
                    <p className="font-inter text-xs text-brand-white/30">{t.handle}</p>
                  )}
                </div>
                {t.verifiedPurchase && (
                  <span className="ml-auto font-montserrat text-[9px] font-semibold tracking-widest text-brand-gold/50 uppercase">
                    Verified
                  </span>
                )}
              </div>

              {t.productTitle && (
                <p className="font-inter text-xs text-brand-white/20 mt-3">
                  Re: {t.productTitle}
                </p>
              )}
            </motion.div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.3 }}
                className="border border-white/5 p-8"
              >
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <Star key={i} size={12} fill="#C9A86A" className="text-brand-gold" />
                  ))}
                </div>
                <p className="font-inter text-sm text-brand-white/70 leading-relaxed mb-6 italic">
                  &ldquo;{testimonials[current].review}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-gold/20 flex items-center justify-center">
                    <span className="font-montserrat text-xs font-bold text-brand-gold">
                      {testimonials[current].name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-montserrat text-xs font-bold text-brand-white uppercase">
                      {testimonials[current].name}
                    </p>
                    {testimonials[current].handle && (
                      <p className="font-inter text-xs text-brand-white/30">
                        {testimonials[current].handle}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between mt-6">
            <button onClick={prev} className="w-10 h-10 border border-white/10 flex items-center justify-center text-brand-white/50 hover:border-brand-gold hover:text-brand-gold transition-colors">
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${i === current ? "bg-brand-gold" : "bg-white/20"}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 border border-white/10 flex items-center justify-center text-brand-white/50 hover:border-brand-gold hover:text-brand-gold transition-colors">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
