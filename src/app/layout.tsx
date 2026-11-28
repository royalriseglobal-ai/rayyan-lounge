import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ray-yan Restaurant & Lounge | Fine Dining & Nightlife in Onikolobo, Abeokuta",
  description:
    "Refined Nigerian cuisine, signature grills, and curated lounge hospitality at Legacy House, off Duro St, Onikolobo, Abeokuta. Dine-in, takeaway, no-contact delivery & table reservations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="antialiased selection:bg-champagne selection:text-obsidian">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}