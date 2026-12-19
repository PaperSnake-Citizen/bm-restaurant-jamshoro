import React, { useCallback, useEffect, useMemo, useReducer, useState } from 'react';
import { CartContext } from './cartStore';
import type { CartContextValue, CartLine } from './cartStore';

type Action =
  | { type: 'add'; line: Omit<CartLine, 'qty'> }
  | { type: 'setQty'; id: string; qty: number }
  | { type: 'remove'; id: string }
  | { type: 'clear' };

const STORAGE_KEY = 'bm-cart-v1';

function reducer(state: CartLine[], action: Action): CartLine[] {
  switch (action.type) {
    case 'add': {
      const existing = state.find((l) => l.id === action.line.id);
      if (existing) return state.map((l) => (l.id === existing.id ? { ...l, qty: Math.min(l.qty + 1, 50) } : l));
      return [...state, { ...action.line, qty: 1 }];
    }
    case 'setQty':
      return action.qty <= 0
        ? state.filter((l) => l.id !== action.id)
        : state.map((l) => (l.id === action.id ? { ...l, qty: Math.min(action.qty, 50) } : l));
    case 'remove':
      return state.filter((l) => l.id !== action.id);
    case 'clear':
      return [];
  }
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lines, dispatch] = useReducer(reducer, [], loadSavedCart);
  const [isOpen, setIsOpen] = useState(false);

  // Persist changes after initializing the reducer from storage.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines]);

  const addItem = useCallback((line: Omit<CartLine, 'qty'>) => dispatch({ type: 'add', line }), []);
  const setQty = useCallback((id: string, qty: number) => dispatch({ type: 'setQty', id, qty }), []);
  const removeItem = useCallback((id: string) => dispatch({ type: 'remove', id }), []);
  const clear = useCallback(() => dispatch({ type: 'clear' }), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((s, l) => s + l.unitPrice * l.qty, 0),
      isOpen,
      addItem,
      setQty,
      removeItem,
      clear,
      openCart,
      closeCart,
    }),
    [lines, isOpen, addItem, setQty, removeItem, clear, openCart, closeCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

function loadSavedCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as CartLine[];
    }
  } catch {
    /* ignore broken or blocked storage */
  }
  return [];
}
