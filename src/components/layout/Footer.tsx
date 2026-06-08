import Link from "next/link";
import { Instagram, Twitter, Facebook } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-black border-t border-white/5">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-7 h-7">
                <path d="M2 4L16 28L30 4" stroke="#C9A86A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M8 4H24" stroke="#C9A86A" strokeWidth="2" strokeLinecap="round"/>
                <path d="M12 16H20" stroke="#C9A86A" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span className="font-montserrat font-bold text-base tracking-widest text-brand-white uppercase">
                Verse2Impress
              </span>
            </div>
            <p className="font-inter text-sm text-brand-white/50 leading-relaxed mb-6 max-w-xs">
              Premium faith-inspired streetwear rooted in Scripture and designed for everyday influence.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-white/40 hover:text-brand-gold transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </Link>
              <Link
                href={siteConfig.links.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-white/40 hover:text-brand-gold transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </Link>
              <Link
                href={siteConfig.links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-white/40 hover:text-brand-gold transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </Link>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-montserrat text-xs font-semibold tracking-widest text-brand-white uppercase mb-6">
              Shop
            </h3>
            <ul className="space-y-3">
              {[
                { label: "All Products", href: "/shop" },
                { label: "Hoodies", href: "/shop?category=hoodies" },
                { label: "Tees", href: "/shop?category=tees" },
                { label: "Joggers", href: "/shop?category=joggers" },
                { label: "Hats", href: "/shop?category=hats" },
                { label: "Accessories", href: "/shop?category=accessories" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-inter text-sm text-brand-white/50 hover:text-brand-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-montserrat text-xs font-semibold tracking-widest text-brand-white uppercase mb-6">
              Company
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Our Story", href: "/about" },
                { label: "Journal", href: "/journal" },
                { label: "Contact", href: "/contact" },
                { label: "Wholesale", href: "/contact?subject=wholesale" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-inter text-sm text-brand-white/50 hover:text-brand-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-montserrat text-xs font-semibold tracking-widest text-brand-white uppercase mb-6">
              Support
            </h3>
            <ul className="space-y-3">
              {[
                { label: "FAQ", href: "/contact#faq" },
                { label: "Shipping Policy", href: "/shipping" },
                { label: "Returns & Exchanges", href: "/returns" },
                { label: "Size Guide", href: "/size-guide" },
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-inter text-sm text-brand-white/50 hover:text-brand-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Scripture Bar */}
      <div className="border-t border-white/5 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-inter text-xs text-brand-gold/60 italic">
            &ldquo;Whatever you do, do it heartily, as to the Lord.&rdquo; — Colossians 3:23
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/5 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="font-inter text-xs text-brand-white/30">
            © {currentYear} Verse2Impress. All rights reserved.
          </p>
          <p className="font-inter text-xs text-brand-white/20">
            Wear the Word. Live the Verse.
          </p>
        </div>
      </div>
    </footer>
  );
}
