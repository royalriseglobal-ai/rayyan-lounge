"use client";

import React, { createContext, useContext, useState } from "react";
import { DishItem, SpicePreference } from "@/data/menu";

export type OrderMode = "Dine-in" | "Takeaway" | "No-contact delivery";

export interface CartLine {
  key: string;
  dish: DishItem;
  spice: SpicePreference;
  quantity: number;
}

interface CartContextValue {
  items: CartLine[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isBookingOpen: boolean;
  setIsBookingOpen: (open: boolean) => void;
  orderMode: OrderMode;
  setOrderMode: (mode: OrderMode) => void;
  addToCart: (dish: DishItem, spice: SpicePreference) => void;
  updateQuantity: (key: string, delta: number) => void;
  clearCart: () => void;
  totalCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [orderMode, setOrderMode] = useState<OrderMode>("Takeaway");

  const addToCart = (dish: DishItem, spice: SpicePreference) => {
    const key = `${dish.id}-${spice}`;
    setItems((prev) => {
      const existing = prev.find((line) => line.key === key);
      if (existing) {
        return prev.map((line) =>
          line.key === key ? { ...line, quantity: line.quantity + 1 } : line
        );
      }
      return [...prev, { key, dish, spice, quantity: 1 }];
    });
  };

  const updateQuantity = (key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((line) =>
          line.key === key ? { ...line, quantity: line.quantity + delta } : line
        )
        .filter((line) => line.quantity > 0)
    );
  };

  const clearCart = () => setItems([]);

  const totalCount = items.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = items.reduce(
    (sum, line) => sum + line.dish.price * line.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        setIsCartOpen,
        isBookingOpen,
        setIsBookingOpen,
        orderMode,
        setOrderMode,
        addToCart,
        updateQuantity,
        clearCart,
        totalCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}