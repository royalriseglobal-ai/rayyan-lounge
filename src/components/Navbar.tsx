"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { ShoppingBag, CalendarDays, Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { BUSINESS_INFO } from "@/data/menu";

export default function Navbar() {
  const { totalCount, setIsCartOpen, setIsBookingOpen } = useCart();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-obsidian/85 backdrop-blur-xl border-b border-champagne/15">
      {/* Champagne Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] bg-gradient-to-r from-burgundy via-champagne to-champagne-light origin-left"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        {/* Classic Brand Wordmark */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full border border-champagne/50 bg-velvet-card flex items-center justify-center text-champagne group-hover:border-champagne transition-colors">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <span className="block font-serif text-2xl tracking-[0.14em] font-semibold text-ivory leading-none">
              {BUSINESS_INFO.shortName}
            </span>
            <span className="block text-[10px] uppercase tracking-[0.28em] text-champagne mt-1">
              {BUSINESS_INFO.tagline}
            </span>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-9 text-xs uppercase tracking-[0.2em] text-ivory-muted">
          <a href="#menu" className="hover:text-champagne transition-colors">
            Curated Menu
          </a>
          <a href="#experience" className="hover:text-champagne transition-colors">
            The Lounge
          </a>
          <a href="#reviews" className="hover:text-champagne transition-colors">
            Guest Notes
          </a>
          <a href="#visit" className="hover:text-champagne transition-colors">
            Legacy House
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsBookingOpen(true)}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-champagne/40 text-champagne text-xs uppercase tracking-[0.16em] hover:bg-champagne hover:text-obsidian transition-all cursor-pointer"
          >
            <CalendarDays className="w-3.5 h-3.5" />
            Reserve Table
          </button>

          <button
            onClick={() => setIsCartOpen(true)}
            aria-label="Open order bag"
            className="relative inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-champagne text-obsidian font-semibold text-xs uppercase tracking-[0.14em] hover:bg-champagne-light transition-all shadow-lg shadow-champagne/15 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Order</span>
            <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-obsidian text-champagne text-[11px] font-bold">
              {totalCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}