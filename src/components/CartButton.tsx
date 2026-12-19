import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from './cartStore';

// Put this inside your header/navbar: <CartButton />
const CartButton: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { count, openCart } = useCart();

  return (
    <button
      onClick={openCart}
      aria-label={count > 0 ? `Open cart, ${count} items` : 'Open cart'}
      className={`relative p-2 text-white hover:text-orange-500 transition-colors ${className}`}
    >
      <ShoppingCart size={24} />
      {count > 0 && (
        <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[10px] font-black rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center">
          {count}
        </span>
      )}
    </button>
  );
};

export default CartButton;
