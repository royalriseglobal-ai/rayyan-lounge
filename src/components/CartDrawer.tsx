"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Send, ShoppingBag, Trash2 } from "lucide-react";
import { useCart, OrderMode } from "@/context/CartContext";
import { BUSINESS_INFO } from "@/data/menu";

const MODES: OrderMode[] = ["Dine-in", "Takeaway", "No-contact delivery"];

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    orderMode,
    setOrderMode,
    updateQuantity,
    clearCart,
    subtotal,
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [deliveryNote, setDeliveryNote] = useState("");

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return;

    const lines = items.map(
      (line, i) =>
        `${i + 1}. ${line.dish.name} (${line.spice}) x${line.quantity} — ₦${(
          line.dish.price * line.quantity
        ).toLocaleString()}`
    );

    const message = [
      `Hello *${BUSINESS_INFO.name}*! I'd like to place an order:`,
      ``,
      `*Service Type:* ${orderMode}`,
      customerName ? `*Name:* ${customerName}` : null,
      ``,
      `*Order Summary:*`,
      ...lines,
      ``,
      `*Estimated Total:* ₦${subtotal.toLocaleString()}`,
      deliveryNote ? `*Location / Note:* ${deliveryNote}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-velvet border-l border-champagne/25 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-champagne" />
                <h3 className="font-serif text-2xl font-semibold text-ivory">
                  Your Order Bag
                </h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full hover:bg-white/10 text-ivory-muted hover:text-ivory cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Service Mode Switcher */}
            <div className="px-6 pt-4">
              <p className="text-[11px] uppercase tracking-[0.18em] text-champagne mb-2">
                Choose Service Style
              </p>
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-obsidian border border-white/10">
                {MODES.map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setOrderMode(mode)}
                    className={`py-2 px-1.5 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${
                      orderMode === mode
                        ? "bg-champagne text-obsidian font-semibold"
                        : "text-ivory-muted hover:text-ivory"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
                  <ShoppingBag className="w-10 h-10 text-champagne/40" />
                  <p className="font-serif text-2xl text-ivory">
                    Your bag is currently empty
                  </p>
                  <p className="text-xs text-ivory-muted max-w-xs">
                    Select your favorite mains, grills, or signature lounge drinks
                    from the menu to start your order.
                  </p>
                </div>
              ) : (
                <>
                  {items.map((line) => (
                    <div
                      key={line.key}
                      className="p-4 rounded-xl bg-velvet-card border border-white/10 flex items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <p className="font-serif text-lg font-semibold text-ivory leading-tight">
                          {line.dish.name}
                        </p>
                        <p className="text-xs text-champagne">{line.spice}</p>
                        <p className="text-xs text-ivory-muted">
                          ₦{(line.dish.price * line.quantity).toLocaleString()}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(line.key, -1)}
                          className="w-7 h-7 rounded-full border border-white/15 flex items-center justify-center text-ivory hover:border-champagne cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-5 text-center text-sm font-semibold">
                          {line.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(line.key, 1)}
                          className="w-7 h-7 rounded-full border border-white/15 flex items-center justify-center text-ivory hover:border-champagne cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Customer Info */}
                  <div className="pt-2 space-y-3">
                    <input
                      type="text"
                      placeholder="Your Name (optional)"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-obsidian border border-white/15 text-sm text-ivory placeholder:text-ivory-muted/60 focus:outline-none focus:border-champagne"
                    />
                    <input
                      type="text"
                      placeholder={
                        orderMode === "No-contact delivery"
                          ? "Delivery address in Abeokuta..."
                          : orderMode === "Dine-in"
                          ? "Table number or arrival time..."
                          : "Pickup time or extra request..."
                      }
                      value={deliveryNote}
                      onChange={(e) => setDeliveryNote(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-obsidian border border-white/15 text-sm text-ivory placeholder:text-ivory-muted/60 focus:outline-none focus:border-champagne"
                    />
                  </div>
                </>
              )}
            </div>

            {/* Footer Checkout */}
            {items.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-obsidian/90 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.18em] text-ivory-muted">
                    Subtotal
                  </span>
                  <span className="font-serif text-2xl font-bold text-champagne">
                    ₦{subtotal.toLocaleString()}
                  </span>
                </div>

                <button
                  onClick={handleWhatsAppCheckout}
                  className="w-full py-4 rounded-full bg-champagne text-obsidian font-semibold text-xs uppercase tracking-[0.18em] hover:bg-champagne-light transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send Order via WhatsApp
                </button>

                <button
                  onClick={clearCart}
                  className="w-full py-1.5 text-xs text-ivory-muted hover:text-red-400 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear Order Bag
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}