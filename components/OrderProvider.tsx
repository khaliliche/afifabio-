"use client";
import { useState } from "react";
import { OrderContext } from "./order-context";
import OrderModal from "./OrderModal";

export default function OrderProvider({ children }: { children: React.ReactNode }) {
  const [packId, setPackId] = useState<number | null>(null);
  return (
    <OrderContext.Provider
      value={{ packId, open: setPackId, close: () => setPackId(null), setPack: setPackId }}
    >
      {children}
      <OrderModal />
    </OrderContext.Provider>
  );
}
