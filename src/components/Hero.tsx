"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CalendarDays, MapPin, Star, CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { BUSINESS_INFO } from "@/data/menu";

export default function Hero() {
  const { setIsBookingOpen } = useCart();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  return (
    <section
      ref={sectionRef}
      className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 deco-grid overflow-hidden border-b border-champagne/10"
    >
      {/* Ambient Radial Glows */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full bg-champagne/8 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-10 w-[420px] h-[420px] rounded-full bg-burgundy/15 blur-[130px]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-7"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-champagne/30 bg-velvet-card/80 text-xs tracking-[0.18em] uppercase text-champagne">
            <MapPin className="w-3.5 h-3.5" />
            <span>Legacy House · Onikolobo, Abeokuta</span>
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-[68px] font-semibold leading-[1.04] tracking-tight text-ivory">
            Classic Nigerian Dining &amp;{" "}
            <span className="italic text-champagne font-normal">
              Velvet Lounge
            </span>{" "}
            Nights.
          </h1>

          <p className="text-base sm:text-lg text-ivory-muted max-w-xl leading-relaxed">
            From firewood-smoky Jollof and fresh catfish pepper soup to late-night
            lounge pours—experience warm hospitality at{" "}
            <span className="text-ivory font-medium">Ray-yan Restaurant &amp; Lounge</span>.
            Order seamlessly for dine-in, takeaway, or no-contact delivery.
          </p>

          {/* Service Pills */}
          <div className="flex flex-wrap gap-3 pt-1">
            {BUSINESS_INFO.services.map((service) => (
              <span
                key={service}
                className="inline-flex items-center gap-1.5 text-xs tracking-wider uppercase px-3.5 py-1.5 rounded-md bg-velvet border border-white/10 text-ivory-muted"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-champagne" />
                {service}
              </span>
            ))}
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-3">
            <a
              href="#menu"
              className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-champagne text-obsidian font-semibold text-xs uppercase tracking-[0.18em] hover:bg-champagne-light transition-all shadow-xl shadow-champagne/15"
            >
              Explore Menu &amp; Order
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={() => setIsBookingOpen(true)}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full border border-champagne/45 bg-velvet/70 text-ivory text-xs uppercase tracking-[0.18em] hover:border-champagne hover:text-champagne transition-all cursor-pointer"
            >
              <CalendarDays className="w-4 h-4 text-champagne" />
              Book VIP / Lounge Table
            </button>
          </div>

          {/* Trust & Rating Strip */}
          <div className="pt-4 flex flex-wrap items-center gap-6 border-t border-white/10 text-sm text-ivory-muted">
            <div className="flex items-center gap-2">
              <div className="flex text-champagne">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-champagne text-champagne" />
                ))}
              </div>
              <span className="text-ivory font-semibold">{BUSINESS_INFO.rating}</span>
              <span>({BUSINESS_INFO.reviewCount} Google Reviews)</span>
            </div>
            <span className="hidden sm:inline text-white/20">|</span>
            <span>{BUSINESS_INFO.hours}</span>
          </div>
        </motion.div>

        {/* Right Framed Classic Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative"
        >
          <div className="relative p-3 rounded-[28px] border border-champagne/30 bg-velvet-card/70 shadow-2xl">
            <div className="relative h-[430px] sm:h-[490px] w-full rounded-[20px] overflow-hidden">
              <motion.div style={{ y: imageY }} className="relative w-full h-[115%] -top-[7%]">
                <Image
                  src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=85"
                  alt="Ray-yan Restaurant and Lounge evening ambiance"
                  fill
                  priority
                  className="object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/25 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-champagne">
                    Signature Hospitality
                  </p>
                  <p className="font-serif text-2xl text-ivory mt-0.5">
                    Legacy House, Onikolobo
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-obsidian/85 border border-champagne/40 text-champagne text-xs font-medium">
                  Open Till 2 AM
                </span>
              </div>
            </div>
          </div>

          {/* Floating Reservation Quick-Card */}
          <motion.div
            style={{ y: cardY }}
            className="hidden sm:flex items-center gap-3.5 absolute -bottom-6 -left-6 bg-velvet-card border border-champagne/35 px-5 py-4 rounded-2xl shadow-2xl"
          >
            <div className="w-11 h-11 rounded-full bg-burgundy/30 border border-burgundy flex items-center justify-center text-champagne font-serif text-lg font-bold">
              4.1★
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-champagne">
                Direct WhatsApp Kitchen
              </p>
              <p className="text-sm text-ivory font-medium">
                Zero-delay takeaway &amp; delivery
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}