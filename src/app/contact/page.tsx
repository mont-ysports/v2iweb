"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Instagram, Twitter, Facebook, ChevronDown, Send, CheckCircle } from "lucide-react";
import { faqs } from "@/lib/data/faqs";
import { siteConfig } from "@/config/site";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.email.trim() || !formData.email.includes("@")) newErrors.email = "Valid email required.";
    if (!formData.message.trim() || formData.message.length < 10) newErrors.message = "Message must be at least 10 characters.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setFormStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setFormStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setFormStatus("error");
      }
    } catch {
      setFormStatus("error");
    }
  };

  const updateField = (field: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const inputClass = (field: string) =>
    `w-full bg-white/5 border ${errors[field] ? "border-red-500/50" : "border-white/10"} text-brand-white placeholder:text-brand-white/25 font-inter text-sm px-5 py-4 outline-none focus:border-brand-gold/50 transition-colors`;

  return (
    <div className="min-h-screen bg-brand-black">
      {/* Header */}
      <div className="border-b border-white/5 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-px bg-brand-gold" />
            <span className="font-montserrat text-xs font-semibold tracking-[0.3em] text-brand-gold uppercase">Contact</span>
          </div>
          <h1 className="font-montserrat text-4xl sm:text-5xl font-black text-brand-white uppercase tracking-tight">
            Get in Touch
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Form */}
          <div>
            <h2 className="font-montserrat text-xl font-black text-brand-white uppercase tracking-tight mb-2">
              Send a Message
            </h2>
            <p className="font-inter text-sm text-brand-white/50 mb-8">
              We typically respond within 24–48 hours. For urgent matters, email us directly at{" "}
              <a href="mailto:hello@verse2impress.com" className="text-brand-gold hover:text-brand-gold-light transition-colors">
                hello@verse2impress.com
              </a>
            </p>

            {formStatus === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="border border-brand-gold/20 bg-brand-gold/5 p-10 text-center"
              >
                <CheckCircle size={40} className="text-brand-gold mx-auto mb-4" />
                <h3 className="font-montserrat text-lg font-black text-brand-white uppercase tracking-tight mb-2">Message Received</h3>
                <p className="font-inter text-sm text-brand-white/50">We&apos;ll get back to you within 24–48 hours.</p>
                <button
                  onClick={() => setFormStatus("idle")}
                  className="mt-6 font-montserrat text-xs font-bold text-brand-gold uppercase tracking-widest hover:text-brand-gold-light transition-colors"
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <input type="text" placeholder="Your name" value={formData.name} onChange={updateField("name")} className={inputClass("name")} />
                    {errors.name && <p className="font-inter text-xs text-red-400 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <input type="email" placeholder="Email address" value={formData.email} onChange={updateField("email")} className={inputClass("email")} />
                    {errors.email && <p className="font-inter text-xs text-red-400 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <select value={formData.subject} onChange={updateField("subject")} className={inputClass("subject") + " cursor-pointer appearance-none"}>
                  <option value="" className="bg-zinc-900">Select a subject</option>
                  <option value="order" className="bg-zinc-900">Order Inquiry</option>
                  <option value="returns" className="bg-zinc-900">Returns & Exchanges</option>
                  <option value="wholesale" className="bg-zinc-900">Wholesale</option>
                  <option value="collaboration" className="bg-zinc-900">Collaboration</option>
                  <option value="other" className="bg-zinc-900">Other</option>
                </select>

                <div>
                  <textarea
                    placeholder="Your message..."
                    value={formData.message}
                    onChange={updateField("message")}
                    rows={6}
                    className={inputClass("message") + " resize-none"}
                  />
                  {errors.message && <p className="font-inter text-xs text-red-400 mt-1">{errors.message}</p>}
                </div>

                {formStatus === "error" && (
                  <p className="font-inter text-xs text-red-400">Something went wrong. Please try again.</p>
                )}

                <button
                  type="submit"
                  disabled={formStatus === "loading"}
                  className="inline-flex items-center gap-2 bg-brand-gold text-brand-black font-montserrat text-xs font-bold tracking-widest uppercase px-8 py-4 hover:bg-brand-gold-light transition-colors disabled:opacity-50"
                >
                  {formStatus === "loading" ? "Sending..." : (<><Send size={14} /> Send Message</>)}
                </button>
              </form>
            )}
          </div>

          {/* Info + Social */}
          <div>
            <div className="mb-12">
              <h2 className="font-montserrat text-xl font-black text-brand-white uppercase tracking-tight mb-6">Contact Info</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-white/10 flex items-center justify-center">
                    <Mail size={16} className="text-brand-gold" />
                  </div>
                  <div>
                    <p className="font-montserrat text-xs text-brand-white/40 uppercase tracking-widest mb-0.5">Email</p>
                    <a href="mailto:hello@verse2impress.com" className="font-inter text-sm text-brand-white hover:text-brand-gold transition-colors">
                      hello@verse2impress.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="font-montserrat text-xl font-black text-brand-white uppercase tracking-tight mb-6">Follow Us</h2>
              <div className="space-y-4">
                {[
                  { icon: Instagram, label: "Instagram", handle: "@verse2impress", href: siteConfig.links.instagram },
                  { icon: Twitter, label: "Twitter / X", handle: "@verse2impress", href: siteConfig.links.twitter },
                  { icon: Facebook, label: "Facebook", handle: "Verse2Impress", href: siteConfig.links.facebook },
                ].map(({ icon: Icon, label, handle, href }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                    <div className="w-10 h-10 border border-white/10 group-hover:border-brand-gold/40 flex items-center justify-center transition-colors">
                      <Icon size={16} className="text-brand-white/40 group-hover:text-brand-gold transition-colors" />
                    </div>
                    <div>
                      <p className="font-montserrat text-xs text-brand-white/40 uppercase tracking-widest mb-0.5">{label}</p>
                      <p className="font-inter text-sm text-brand-white group-hover:text-brand-gold transition-colors">{handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div id="faq" className="mt-20 pt-16 border-t border-white/5">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-6 h-px bg-brand-gold" />
              <span className="font-montserrat text-xs font-semibold tracking-[0.3em] text-brand-gold uppercase">FAQ</span>
              <div className="w-6 h-px bg-brand-gold" />
            </div>
            <h2 className="font-montserrat text-3xl sm:text-4xl font-black text-brand-white uppercase tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-2">
            {faqs.map((faq) => (
              <div key={faq.id} className="border border-white/5 hover:border-brand-gold/20 transition-colors">
                <button
                  onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-montserrat text-sm font-semibold text-brand-white uppercase tracking-wide pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-brand-gold flex-shrink-0 transition-transform ${openFaq === faq.id ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {openFaq === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="font-inter text-sm text-brand-white/60 leading-relaxed px-6 pb-6">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
