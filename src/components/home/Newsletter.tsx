"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setErrorMessage("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
        setErrorMessage("Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-zinc-950 relative overflow-hidden">
      {/* Gold accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="w-6 h-px bg-brand-gold" />
          <span className="font-montserrat text-xs font-semibold tracking-[0.3em] text-brand-gold uppercase">
            The Inner Circle
          </span>
          <div className="w-6 h-px bg-brand-gold" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-montserrat text-3xl sm:text-4xl font-black text-brand-white uppercase tracking-tight mb-4"
        >
          Stay Connected
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="font-inter text-base text-brand-white/50 leading-relaxed mb-10"
        >
          Join the V2I community. Get early access to drops, exclusive discounts, scripture devotionals, and behind-the-scenes content — before anyone else.
        </motion.p>

        {status === "success" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-4"
          >
            <CheckCircle size={40} className="text-brand-gold" />
            <p className="font-montserrat text-sm font-semibold text-brand-white uppercase tracking-widest">
              You&apos;re In!
            </p>
            <p className="font-inter text-sm text-brand-white/50">
              Welcome to the inner circle. Check your inbox for a confirmation.
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") setStatus("idle");
              }}
              placeholder="Your email address"
              className="flex-1 bg-white/5 border border-white/10 text-brand-white placeholder:text-brand-white/30 font-inter text-sm px-5 py-4 outline-none focus:border-brand-gold/50 transition-colors"
              required
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center justify-center gap-2 bg-brand-gold text-brand-black font-montserrat text-xs font-bold tracking-widest uppercase px-8 py-4 hover:bg-brand-gold-light transition-colors disabled:opacity-50"
            >
              {status === "loading" ? "..." : (
                <>
                  Join
                  <ArrowRight size={14} />
                </>
              )}
            </button>
          </motion.form>
        )}

        {status === "error" && (
          <p className="font-inter text-xs text-red-400 mt-3">{errorMessage}</p>
        )}

        <p className="font-inter text-xs text-brand-white/25 mt-4">
          No spam, ever. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
