import React, { useEffect, useState } from 'react';
import { ShoppingCart, X, Plus, Minus, Trash2, MessageCircle } from 'lucide-react';
import { useCart } from './cartStore';
import type { CartLine } from './cartStore';
import { siteConfig } from './siteConfig';

const CUSTOMER_KEY = 'bm-customer-v1';

type OrderType = 'Delivery' | 'Pickup';

interface Customer {
  name: string;
  phone: string;
  address: string;
  type: OrderType;
  notes: string;
}

export function buildOrderMessage(lines: CartLine[], c: Customer): string {
  const total = lines.reduce((s, l) => s + l.unitPrice * l.qty, 0);
  const items = lines.flatMap((l) => {
    const row = `${l.qty}x ${l.name} - Rs ${l.unitPrice * l.qty}`;
    return l.detail ? [row, `   (${l.detail})`] : [row];
  });
  return [
    `Hi ${siteConfig.restaurantName}! New order from the website 🍽️`,
    '',
    `Name: ${c.name.trim()}`,
    `Phone: ${c.phone.trim()}`,
    `Type: ${c.type}`,
    c.type === 'Delivery' ? `Address: ${c.address.trim()}` : null,
    '',
    ...items,
    '',
    `Total: Rs ${total}${c.type === 'Delivery' ? ' (delivery charges extra, if any)' : ''}`,
    c.notes.trim() ? `Notes: ${c.notes.trim()}` : null,
    '',
    'Please confirm my order. Thank you!',
  ]
    .filter((l): l is string => l !== null)
    .join('\n');
}

export function buildOrderLink(lines: CartLine[], c: Customer): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(buildOrderMessage(lines, c))}`;
}

const emptyCustomer: Customer = { name: '', phone: '', address: '', type: 'Delivery', notes: '' };

function loadCustomer(): Customer {
  try {
    const raw = localStorage.getItem(CUSTOMER_KEY);
    if (raw) return { ...emptyCustomer, ...JSON.parse(raw), notes: '' };
  } catch {
    /* ignore */
  }
  return emptyCustomer;
}

const inputClass =
  'w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-orange-500';

const CartDrawer: React.FC = () => {
  const { lines, count, total, isOpen, setQty, removeItem, clear, openCart, closeCart } = useCart();
  const [customer, setCustomer] = useState<Customer>(emptyCustomer);
  const [errors, setErrors] = useState<Partial<Record<keyof Customer, string>>>({});

  useEffect(() => setCustomer(loadCustomer()), []);

  // lock page scroll + close on Escape while open
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeCart();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, closeCart]);

  const update = (patch: Partial<Customer>) => {
    setCustomer((c) => ({ ...c, ...patch }));
    setErrors({});
  };

  const validate = () => {
    const e: Partial<Record<keyof Customer, string>> = {};
    if (customer.name.trim().length < 2) e.name = 'Please enter your name.';
    const digits = customer.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) e.phone = 'Enter a valid phone number, e.g. 0300 1234567.';
    if (customer.type === 'Delivery' && customer.address.trim().length < 8) e.address = 'Please enter your full delivery address.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const sendOrder = () => {
    if (lines.length === 0 || !validate()) return;
    try {
      localStorage.setItem(CUSTOMER_KEY, JSON.stringify({ ...customer, notes: '' }));
    } catch {
      /* ignore */
    }
    const url = buildOrderLink(lines, customer);
    const win = window.open(url, '_blank');
    if (!win) window.location.href = url; // popup blocked -> open in same tab
    clear();
    closeCart();
  };

  return (
    <>
      {/* Floating cart button */}
      {count > 0 && !isOpen && (
        <button
          onClick={openCart}
          aria-label={`Open cart, ${count} items`}
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 bg-orange-600 hover:bg-orange-500 text-white font-black pl-4 pr-5 py-3 rounded-2xl shadow-2xl shadow-orange-900/40 transition-colors"
        >
          <span className="relative">
            <ShoppingCart size={22} />
            <span className="absolute -top-2 -right-2 bg-white text-orange-600 text-[10px] font-black rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center">
              {count}
            </span>
          </span>
          <span className="text-sm tabular-nums">Rs. {total}</span>
        </button>
      )}

      {/* Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Your order">
          <div className="absolute inset-0 bg-black/70" onClick={closeCart} />
          <div className="relative w-full max-w-md h-full bg-zinc-950 border-l border-white/10 flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <h3 className="text-white font-black italic tracking-tighter text-2xl">YOUR ORDER</h3>
              <button onClick={closeCart} aria-label="Close cart" className="text-zinc-400 hover:text-white p-2">
                <X size={22} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
              {lines.length === 0 ? (
                <p className="text-zinc-500 text-sm text-center py-16">Your cart is empty. Add something from the menu.</p>
              ) : (
                <>
                  <ul className="space-y-3">
                    {lines.map((l) => (
                      <li key={l.id} className="bg-zinc-900/60 border border-white/5 rounded-2xl p-4">
                        <div className="flex justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-white font-bold text-sm">{l.name}</p>
                            {l.detail && <p className="text-zinc-500 text-xs mt-1">{l.detail}</p>}
                          </div>
                          <button onClick={() => removeItem(l.id)} aria-label={`Remove ${l.name}`} className="text-zinc-600 hover:text-red-500 self-start">
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-1 bg-zinc-800 rounded-xl">
                            <button onClick={() => setQty(l.id, l.qty - 1)} aria-label="Decrease quantity" className="p-2 text-zinc-300 hover:text-white">
                              <Minus size={14} />
                            </button>
                            <span className="w-6 text-center text-white font-bold text-sm tabular-nums">{l.qty}</span>
                            <button onClick={() => setQty(l.id, l.qty + 1)} aria-label="Increase quantity" className="p-2 text-zinc-300 hover:text-white">
                              <Plus size={14} />
                            </button>
                          </div>
                          <span className="text-orange-500 font-black tabular-nums">Rs. {l.unitPrice * l.qty}</span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                      {(['Delivery', 'Pickup'] as OrderType[]).map((t) => (
                        <button
                          key={t}
                          onClick={() => update({ type: t })}
                          className={`py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-colors ${
                            customer.type === t ? 'bg-orange-600 text-white' : 'bg-zinc-900 text-zinc-500 border border-white/5'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>

                    <div>
                      <input className={inputClass} placeholder="Your name" value={customer.name} onChange={(e) => update({ name: e.target.value })} autoComplete="name" />
                      {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <input className={inputClass} placeholder="Phone number" inputMode="tel" value={customer.phone} onChange={(e) => update({ phone: e.target.value })} autoComplete="tel" />
                      {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                    </div>
                    {customer.type === 'Delivery' && (
                      <div>
                        <textarea className={inputClass} rows={2} placeholder="Full delivery address" value={customer.address} onChange={(e) => update({ address: e.target.value })} autoComplete="street-address" />
                        {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address}</p>}
                      </div>
                    )}
                    <textarea className={inputClass} rows={2} placeholder="Notes (optional), e.g. less spicy" value={customer.notes} onChange={(e) => update({ notes: e.target.value })} />
                  </div>
                </>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-white/10 px-5 py-4 space-y-3 bg-zinc-950">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400 text-sm">Total</span>
                  <span className="text-white text-2xl font-black tabular-nums">Rs. {total}</span>
                </div>
                <p className="text-zinc-500 text-xs">
                  {customer.type === 'Delivery' ? 'Delivery charges, if any, are confirmed by the restaurant on WhatsApp. ' : ''}
                  Your order is a request until the restaurant confirms it.
                </p>
                <button
                  onClick={sendOrder}
                  className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-black py-4 rounded-2xl transition-colors"
                >
                  <MessageCircle size={20} /> Send order on WhatsApp
                </button>
                <button onClick={clear} className="w-full text-zinc-600 hover:text-zinc-300 text-xs py-1">
                  Clear cart
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default CartDrawer;
