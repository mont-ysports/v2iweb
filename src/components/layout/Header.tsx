"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, Heart, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";
import type { CartItem } from "@/lib/types";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Read cart/wishlist counts from localStorage
  useEffect(() => {
    const updateCounts = () => {
      try {
        const cart = localStorage.getItem("v2i_cart");
        if (cart) {
          const items: CartItem[] = JSON.parse(cart);
          setCartCount(items.reduce((s, i) => s + i.quantity, 0));
        }
        const wishlist = localStorage.getItem("v2i_wishlist");
        if (wishlist) {
          const items = JSON.parse(wishlist);
          setWishlistCount(items.length);
        }
      } catch {}
    };
    updateCounts();
    window.addEventListener("storage", updateCounts);
    // Poll every 2s to catch same-tab updates
    const interval = setInterval(updateCounts, 2000);
    return () => {
      window.removeEventListener("storage", updateCounts);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: "Shop", href: "/shop" },
    { label: "About", href: "/about" },
    { label: "Journal", href: "/journal" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-brand-black/95 backdrop-blur-md border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 relative">
                <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path d="M2 4L16 28L30 4" stroke="#C9A86A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8 4H24" stroke="#C9A86A" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M12 16H20" stroke="#C9A86A" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="font-montserrat font-bold text-lg tracking-widest text-brand-white group-hover:text-brand-gold transition-colors uppercase">
                Verse2Impress
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-montserrat text-xs tracking-widest uppercase transition-colors ${
                    pathname === link.href
                      ? "text-brand-gold"
                      : "text-brand-white/70 hover:text-brand-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-4">
              <Link
                href="/shop"
                className="text-brand-white/70 hover:text-brand-white transition-colors p-1"
                aria-label="Search"
              >
                <Search size={18} />
              </Link>
              <Link
                href="/wishlist"
                className="relative text-brand-white/70 hover:text-brand-white transition-colors p-1"
                aria-label="Wishlist"
              >
                <Heart size={18} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-brand-gold text-brand-black text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <Link
                href="/cart"
                className="relative text-brand-white/70 hover:text-brand-white transition-colors p-1"
                aria-label="Cart"
              >
                <ShoppingBag size={18} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-brand-gold text-brand-black text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden text-brand-white/70 hover:text-brand-white transition-colors p-1"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Marquee bar */}
        <div className="bg-brand-gold py-1.5 overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap">
            {Array.from({ length: 4 }).map((_, i) => (
              <span
                key={i}
                className="mx-8 font-montserrat text-xs font-semibold tracking-widest text-brand-black uppercase"
              >
                Wear the Word ✦ Live the Verse ✦ Free Shipping Over $150 ✦ Premium Faith Streetwear ✦
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-40 bg-brand-black lg:hidden"
          >
            <div className="flex flex-col h-full pt-24 pb-8 px-8">
              <nav className="flex flex-col gap-6">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <Link
                      href={link.href}
                      className={`font-montserrat text-3xl font-bold uppercase tracking-wider transition-colors ${
                        pathname === link.href
                          ? "text-brand-gold"
                          : "text-brand-white hover:text-brand-gold"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto">
                <p className="text-brand-white/30 font-inter text-sm">
                  &quot;Wear the Word. Live the Verse.&quot;
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer for fixed header + marquee */}
      <div className="h-16 lg:h-20" />
      <div className="h-7" />
    </>
  );
}
