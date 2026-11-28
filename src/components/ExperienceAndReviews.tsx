"use client";

import { motion } from "framer-motion";
import { Wine, UtensilsCrossed, Truck, Star, Quote } from "lucide-react";
import { GUEST_REVIEWS, BUSINESS_INFO } from "@/data/menu";

const PILLARS = [
  {
    icon: UtensilsCrossed,
    title: "Refined Dine-In Hospitality",
    desc: "Warm lighting, attentive table service, and freshly plated Nigerian classics inside Legacy House.",
  },
  {
    icon: Wine,
    title: "Evening Lounge & Drinks",
    desc: "Curated cocktails, chilled palm wine, and smooth weekend rhythms for relaxed nights in Onikolobo.",
  },
  {
    icon: Truck,
    title: "Takeaway & No-Contact Delivery",
    desc: "Structured WhatsApp ordering so your meal arrives sealed, hot, and accurate right on schedule.",
  },
];

export default function ExperienceAndReviews() {
  return (
    <>
      {/* Three Pillars */}
      <section
        id="experience"
        className="py-20 bg-velvet border-y border-champagne/10 px-5 sm:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <p className="text-xs uppercase tracking-[0.28em] text-champagne">
              The Legacy House Standard
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory">
              More Than a Meal—A{" "}
              <span className="italic text-champagne font-normal">
                Classic Retreat
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  className="p-8 rounded-2xl bg-velvet-card border border-champagne/15 hover:border-champagne/40 transition-colors space-y-4"
                >
                  <div className="w-12 h-12 rounded-full bg-champagne/10 border border-champagne/35 flex items-center justify-center text-champagne">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-ivory">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ivory-muted leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Guest Reviews */}
      <section id="reviews" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.28em] text-champagne">
              Guest Impressions
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory">
              Trusted Across{" "}
              <span className="italic text-champagne font-normal">Abeokuta</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-velvet-card border border-champagne/25">
            <span className="font-serif text-3xl font-bold text-champagne">
              {BUSINESS_INFO.rating}
            </span>
            <div className="text-xs text-ivory-muted">
              <div className="flex text-champagne mb-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-champagne" />
                ))}
              </div>
              Based on {BUSINESS_INFO.reviewCount} Google reviews
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {GUEST_REVIEWS.map((review, index) => (
            <motion.div
              key={review.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-7 rounded-2xl bg-velvet-card border border-white/10 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <Quote className="w-7 h-7 text-champagne/40" />
                <p className="text-sm sm:text-base text-ivory leading-relaxed italic">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="font-serif text-lg font-semibold text-ivory">
                  {review.author}
                </p>
                <p className="text-xs text-champagne">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}