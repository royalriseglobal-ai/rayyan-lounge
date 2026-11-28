"use client";

import { MapPin, Phone, Clock, Navigation, ShoppingBag } from "lucide-react";
import { BUSINESS_INFO } from "@/data/menu";
import { useCart } from "@/context/CartContext";

export default function LocationFooter() {
  const { totalCount, subtotal, setIsCartOpen } = useCart();

  return (
    <footer
      id="visit"
      className="bg-velvet border-t border-champagne/15 pt-20 pb-28 md:pb-14 px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs uppercase tracking-[0.28em] text-champagne">
            Visit Legacy House
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory">
            Dine &amp; Unwind at{" "}
            <span className="italic text-champagne font-normal">Ray-yan</span>
          </h2>
          <p className="text-sm sm:text-base text-ivory-muted max-w-lg leading-relaxed">
            Located right off Duro Street in Onikolobo, Abeokuta. Pull up for
            evening grills, chilled drinks, or seamless takeaway pickup.
          </p>

          <div className="space-y-3.5 pt-2 text-sm text-ivory">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-champagne shrink-0 mt-0.5" />
              <div>
                <p>{BUSINESS_INFO.address}</p>
                <p className="text-xs text-ivory-muted mt-0.5">
                  Google Plus Code: {BUSINESS_INFO.plusCode}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-champagne shrink-0" />
              <a
                href={`tel:${BUSINESS_INFO.phoneDisplay.replace(/\s+/g, "")}`}
                className="hover:text-champagne transition-colors"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-champagne shrink-0" />
              <span>{BUSINESS_INFO.hours}</span>
            </div>
          </div>

          <div className="pt-3 flex flex-wrap gap-3">
            <a
              href={BUSINESS_INFO.mapsQuery}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-champagne text-obsidian font-semibold text-xs uppercase tracking-[0.16em] hover:bg-champagne-light transition-all"
            >
              <Navigation className="w-4 h-4" />
              Open in Google Maps
            </a>
            <a
              href={`tel:${BUSINESS_INFO.phoneDisplay.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-champagne/40 text-ivory text-xs uppercase tracking-[0.16em] hover:border-champagne hover:text-champagne transition-all"
            >
              <Phone className="w-4 h-4 text-champagne" />
              Call Lounge Desk
            </a>
          </div>
        </div>

        {/* Classic Location Card */}
        <div className="lg:col-span-6 rounded-3xl bg-velvet-card border border-champagne/25 p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p className="font-serif text-2xl font-semibold text-ivory">
                {BUSINESS_INFO.name}
              </p>
              <p className="text-xs text-champagne mt-0.5">
                Onikolobo · Abeokuta, Ogun State
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-burgundy/30 border border-burgundy text-xs text-ivory">
              4.1 ★ Rated
            </span>
          </div>

          <div className="grid sm:grid-cols-3 gap-3 text-center">
            {BUSINESS_INFO.services.map((srv) => (
              <div
                key={srv}
                className="p-3.5 rounded-xl bg-obsidian/80 border border-white/10 text-xs uppercase tracking-wider text-ivory"
              >
                {srv}
              </div>
            ))}
          </div>

          <p className="text-xs text-ivory-muted leading-relaxed">
            Planning a birthday table, hangout night, or group platter? Use the
            reservation button to lock in your preferred section ahead of arrival.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory-muted">
        <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
        <p>Legacy House, off Duro St, Onikolobo, Abeokuta</p>
      </div>

      {/* Sticky Mobile Bag Bar */}
      {totalCount > 0 && (
        <div className="md:hidden fixed bottom-4 inset-x-4 z-40">
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full py-3.5 px-5 rounded-full bg-champagne text-obsidian font-semibold text-xs uppercase tracking-[0.14em] shadow-2xl flex items-center justify-between"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              View Order ({totalCount})
            </span>
            <span>₦{subtotal.toLocaleString()}</span>
          </button>
        </div>
      )}
    </footer>
  );
}