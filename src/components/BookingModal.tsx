"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CalendarDays, Users, Clock, Send } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { BUSINESS_INFO } from "@/data/menu";

export default function BookingModal() {
  const { isBookingOpen, setIsBookingOpen } = useCart();
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("4 Guests");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("8:00 PM");
  const [seating, setSeating] = useState("Main Restaurant Dining");

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      `Hello *${BUSINESS_INFO.name}*! I would like to reserve a table:`,
      ``,
      `*Guest Name:* ${name || "Guest"}`,
      `*Party Size:* ${guests}`,
      `*Section:* ${seating}`,
      `*Date:* ${date || "Tonight"}`,
      `*Time:* ${time}`,
    ].join("\n");

    const url = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setIsBookingOpen(false);
  };

  return (
    <AnimatePresence>
      {isBookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsBookingOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            className="relative z-10 w-full max-w-lg rounded-3xl bg-velvet-card border border-champagne/35 p-7 sm:p-8 shadow-2xl space-y-6"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-champagne">
                  Legacy House Reservations
                </p>
                <h3 className="font-serif text-3xl font-semibold text-ivory mt-1">
                  Reserve Your Table
                </h3>
              </div>
              <button
                onClick={() => setIsBookingOpen(false)}
                className="p-2 rounded-full hover:bg-white/10 text-ivory-muted hover:text-ivory cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleReserve} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-ivory-muted mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-obsidian border border-white/15 text-sm text-ivory focus:outline-none focus:border-champagne"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-ivory-muted mb-1.5">
                    <Users className="w-3.5 h-3.5 text-champagne" />
                    Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-obsidian border border-white/15 text-sm text-ivory focus:outline-none focus:border-champagne"
                  >
                    <option>2 Guests</option>
                    <option>4 Guests</option>
                    <option>6 Guests</option>
                    <option>VIP Group (8+)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-ivory-muted mb-1.5">
                    Seating Area
                  </label>
                  <select
                    value={seating}
                    onChange={(e) => setSeating(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-obsidian border border-white/15 text-sm text-ivory focus:outline-none focus:border-champagne"
                  >
                    <option>Main Restaurant Dining</option>
                    <option>Velvet Lounge Section</option>
                    <option>VIP Booth</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-ivory-muted mb-1.5">
                    <CalendarDays className="w-3.5 h-3.5 text-champagne" />
                    Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-obsidian border border-white/15 text-sm text-ivory focus:outline-none focus:border-champagne"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-ivory-muted mb-1.5">
                    <Clock className="w-3.5 h-3.5 text-champagne" />
                    Preferred Time
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-obsidian border border-white/15 text-sm text-ivory focus:outline-none focus:border-champagne"
                  >
                    <option>1:00 PM</option>
                    <option>4:00 PM</option>
                    <option>7:00 PM</option>
                    <option>8:00 PM</option>
                    <option>10:00 PM</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-4 rounded-full bg-champagne text-obsidian font-semibold text-xs uppercase tracking-[0.18em] hover:bg-champagne-light transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Confirm Reservation on WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}