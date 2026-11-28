"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Plus, Check, Clock } from "lucide-react";
import {
  MENU_ITEMS,
  MenuCategory,
  SpicePreference,
  DishItem,
} from "@/data/menu";
import { useCart } from "@/context/CartContext";

const CATEGORIES: MenuCategory[] = [
  "All",
  "Signature Mains",
  "Grills & Suya",
  "Pepper Soup & Starters",
  "Lounge Cocktails & Wine",
];

const SPICE_LEVELS: SpicePreference[] = [
  "Classic Mild",
  "Chef's Spiced",
  "Extra Pepper",
];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("All");
  const [selectedSpice, setSelectedSpice] = useState<Record<string, SpicePreference>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const { addToCart } = useCart();

  const filteredItems =
    activeCategory === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const handleAdd = (dish: DishItem) => {
    const spice = selectedSpice[dish.id] || "Chef's Spiced";
    addToCart(dish, spice);
    setJustAddedId(dish.id);
    setTimeout(() => setJustAddedId(null), 1100);
  };

  return (
    <section id="menu" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto space-y-4"
      >
        <p className="text-xs uppercase tracking-[0.28em] text-champagne">
          The Ray-yan Kitchen &amp; Bar
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory">
          Curated Flavors of{" "}
          <span className="italic text-champagne font-normal">Onikolobo</span>
        </h2>
        <p className="text-sm sm:text-base text-ivory-muted">
          Customize your spice level, build your bag, and dispatch your order
          directly to our kitchen desk via WhatsApp.
        </p>
      </motion.div>

      {/* Animated Category Tabs */}
      <div className="mt-10 flex flex-wrap justify-center gap-2.5">
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`relative px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                isActive
                  ? "text-obsidian font-semibold"
                  : "text-ivory-muted hover:text-ivory border border-white/10 bg-velvet/60"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="rayyanActiveTab"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-champagne -z-10"
                />
              )}
              {category}
            </button>
          );
        })}
      </div>

      {/* Menu Grid */}
      <motion.div
        layout
        className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-7"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((dish) => {
            const currentSpice = selectedSpice[dish.id] || "Chef's Spiced";
            const isAdded = justAddedId === dish.id;
            const isDrink = dish.category === "Lounge Cocktails & Wine";

            return (
              <motion.article
                layout
                key={dish.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="group rounded-2xl bg-velvet-card border border-white/10 hover:border-champagne/45 overflow-hidden flex flex-col justify-between transition-colors shadow-xl"
              >
                <div>
                  {/* Dish Photo */}
                  <div className="relative h-52 w-full overflow-hidden">
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-velvet-card via-transparent to-black/25" />

                    {dish.badge && (
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-obsidian/85 border border-champagne/40 text-champagne text-[10px] uppercase tracking-[0.16em] font-medium">
                        {dish.badge}
                      </span>
                    )}

                    {dish.prepNote && (
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-obsidian/80 text-ivory-muted text-[11px]">
                        <Clock className="w-3 h-3 text-champagne" />
                        {dish.prepNote}
                      </span>
                    )}
                  </div>

                  {/* Dish Details */}
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-xl font-semibold text-ivory leading-snug">
                        {dish.name}
                      </h3>
                    </div>
                    <p className="font-serif text-xl font-bold text-champagne">
                      ₦{dish.price.toLocaleString()}
                    </p>
                    <p className="text-xs text-ivory-muted leading-relaxed">
                      {dish.description}
                    </p>
                  </div>
                </div>

                {/* Spice Selector & Add Button */}
                <div className="p-5 pt-0 space-y-3.5">
                  {!isDrink && (
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-ivory-muted mb-2">
                        <Flame className="w-3.5 h-3.5 text-champagne" />
                        <span>Spice Preference</span>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {SPICE_LEVELS.map((spice) => (
                          <button
                            key={spice}
                            type="button"
                            onClick={() =>
                              setSelectedSpice((prev) => ({
                                ...prev,
                                [dish.id]: spice,
                              }))
                            }
                            className={`py-1.5 px-1 rounded-lg text-[10px] font-medium transition-all cursor-pointer ${
                              currentSpice === spice
                                ? "bg-burgundy text-ivory border border-champagne/50"
                                : "bg-obsidian/70 text-ivory-muted border border-white/10 hover:text-ivory"
                            }`}
                          >
                            {spice.replace("Chef's ", "")}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => handleAdd(dish)}
                    className={`w-full py-3 rounded-xl text-xs uppercase tracking-[0.16em] font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isAdded
                        ? "bg-emerald-600 text-white"
                        : "bg-champagne/15 text-champagne border border-champagne/40 hover:bg-champagne hover:text-obsidian"
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        Added to Order
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        Add to Order
                      </>
                    )}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}