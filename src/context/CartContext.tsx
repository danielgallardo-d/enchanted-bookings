import { createContext, useContext, useState, ReactNode } from "react";

export interface Service {
  id: string;
  name: string;
  price: number;
  priceLabel: string; // ej. "1,200 CUP" o "desde 4,500 CUP"
  oldPrice?: string;
  image: string;
  description: string;
}

interface CartContextValue {
  items: Service[];
  add: (s: Service) => void;
  remove: (id: string) => void;
  clear: () => void;
  total: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<Service[]>([]);

  const add = (s: Service) => {
    setItems((prev) => (prev.find((i) => i.id === s.id) ? prev : [...prev, s]));
  };
  const remove = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id));
  const clear = () => setItems([]);
  const total = items.reduce((sum, i) => sum + i.price, 0);

  return (
    <CartContext.Provider value={{ items, add, remove, clear, total }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de CartProvider");
  return ctx;
};

export const formatCUP = (n: number) =>
  n.toLocaleString("en-US").replace(/,/g, ",") + " CUP";
