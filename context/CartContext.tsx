"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import type { Product } from "@/data/products";
import { site } from "@/lib/site";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  /** True once we've read (or confirmed the absence of) persisted cart data. */
  hydrated: boolean;
}

type CartAction =
  | { type: "ADD"; product: Product; quantity: number }
  | { type: "REMOVE"; id: string }
  | { type: "UPDATE_QTY"; id: string; quantity: number }
  | { type: "CLEAR" }
  | { type: "HYDRATE"; items: CartItem[] }
  | { type: "MARK_HYDRATED" };

const STORAGE_KEY = "cooleurope-cart";

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD": {
      const existing = state.items.find((i) => i.id === action.product.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.product.id
              ? { ...i, quantity: i.quantity + action.quantity }
              : i
          ),
        };
      }
      return {
        ...state,
        items: [
          ...state.items,
          {
            id: action.product.id,
            name: action.product.name,
            price: action.product.price,
            image: action.product.image,
            quantity: action.quantity,
          },
        ],
      };
    }
    case "REMOVE":
      return { ...state, items: state.items.filter((i) => i.id !== action.id) };
    case "UPDATE_QTY":
      return {
        ...state,
        items: state.items
          .map((i) =>
            i.id === action.id
              ? { ...i, quantity: Math.max(1, action.quantity) }
              : i
          )
          .filter((i) => i.quantity > 0),
      };
    case "CLEAR":
      return { ...state, items: [] };
    case "HYDRATE":
      return { items: action.items, hydrated: true };
    case "MARK_HYDRATED":
      return { ...state, hydrated: true };
    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  vat: number;
  total: number;
  /** True once the cart has been read from localStorage on the client. */
  hydrated: boolean;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    hydrated: false,
  });

  // Hydrate from localStorage once on mount (client only). Always mark as
  // hydrated afterwards so UI can distinguish "empty cart" from "not yet read".
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const items = raw ? (JSON.parse(raw) as CartItem[]) : null;
      if (Array.isArray(items) && items.length > 0) {
        dispatch({ type: "HYDRATE", items });
      } else {
        dispatch({ type: "MARK_HYDRATED" });
      }
    } catch {
      // Ignore corrupt storage — start with an empty (but hydrated) cart.
      dispatch({ type: "MARK_HYDRATED" });
    }
  }, []);

  // Persist on every change.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // Storage may be unavailable (private mode) — fail silently.
    }
  }, [state.items]);

  const value = useMemo<CartContextValue>(() => {
    const subtotal = state.items.reduce(
      (sum, i) => sum + i.price * i.quantity,
      0
    );
    // Product prices already include VAT; show the included portion only.
    const vat = subtotal - subtotal / (1 + site.vatRate);
    return {
      items: state.items,
      itemCount: state.items.reduce((sum, i) => sum + i.quantity, 0),
      subtotal,
      vat,
      total: subtotal,
      hydrated: state.hydrated,
      addToCart: (product, quantity = 1) =>
        dispatch({ type: "ADD", product, quantity }),
      removeFromCart: (id) => dispatch({ type: "REMOVE", id }),
      updateQuantity: (id, quantity) =>
        dispatch({ type: "UPDATE_QTY", id, quantity }),
      clearCart: () => dispatch({ type: "CLEAR" }),
    };
  }, [state.items, state.hydrated]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
