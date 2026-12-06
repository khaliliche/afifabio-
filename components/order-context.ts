"use client";
import { createContext, useContext } from "react";

type Ctx = {
  packId: number | null;
  open: (id: number) => void;
  close: () => void;
  setPack: (id: number) => void;
};

export const OrderContext = createContext<Ctx>({
  packId: null,
  open: () => {},
  close: () => {},
  setPack: () => {},
});

export const useOrder = () => useContext(OrderContext);
