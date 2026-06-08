"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function BrandMission() {
  return (
    <section className="py-20 lg:py-28 bg-zinc-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-6 h-px bg-brand-gold" />
              <span className="font-montserrat text-xs font-semibold tracking-[0.3em] text-brand-gold uppercase">
                Our Mission
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-montserrat text-3xl sm:text-4xl lg:text-5xl font-black text-brand-white uppercase leading-tight mb-6"
            >
              Faith Worn.
              <br />
              <span className="gold-text">Purpose Lived.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-inter text-base text-brand-white/60 leading-relaxed mb-6"
            >
              Verse2Impress exists at the intersection of faith and fashion. We believe your beliefs deserve to be represented at the highest level — with premium materials, intentional design, and scripture woven into every thread.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="font-inter text-base text-brand-white/60 leading-relaxed mb-10"
            >
              We are not a Christian merchandise company. We are a premium streetwear brand whose foundation is Scripture. The difference is in the details.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-montserrat text-xs font-bold tracking-widest text-brand-gold uppercase border-b border-brand-gold pb-0.5 hover:text-brand-gold-light hover:border-brand-gold-light transition-colors group"
              >
                Read Our Story
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          {/* Values Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              {
                number: "01",
                title: "Premium Quality",
                desc: "Every piece crafted from premium fabrics. No compromise.",
              },
              {
                number: "02",
                title: "Scripture-Rooted",
                desc: "Every design begins with the Word, not a trend.",
              },
              {
                number: "03",
                title: "Fashion-Forward",
                desc: "Faith and style aren't opposites. We prove it.",
              },
              {
                number: "04",
                title: "Purpose-Driven",
                desc: "Every purchase supports a life lived on mission.",
              },
            ].map((value, i) => (
              <div
                key={value.number}
                className="border border-white/5 p-6 hover:border-brand-gold/30 transition-colors"
              >
                <p className="font-montserrat text-xs font-bold text-brand-gold/50 mb-3">
                  {value.number}
                </p>
                <h3 className="font-montserrat text-sm font-bold text-brand-white uppercase tracking-wide mb-2">
                  {value.title}
                </h3>
                <p className="font-inter text-xs text-brand-white/40 leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
