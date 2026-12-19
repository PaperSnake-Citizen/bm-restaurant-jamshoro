import React from 'react';
import { Tag, Plus } from 'lucide-react';
import { useCart } from './cartStore';
import { deals } from './restaurantData';

const AllDeals: React.FC = () => {
  const { addItem, openCart } = useCart();

  const addDeal = (id: number, price: number, items: string) => {
    addItem({ id: `deal-${id}`, name: `Deal ${id}`, unitPrice: price, detail: items });
    openCart();
  };

  return (
    <section id='deals' className="py-20 bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black mb-4 italic tracking-tighter">THE DEAL VAULT</h2>
          <p className="text-zinc-500 max-w-2xl mx-auto uppercase tracking-widest text-xs">
            Unbeatable Value • Jamshoro Specials • Freshly Prepared
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {deals.map((deal) => (
            <div
              key={deal.id}
              className={`group relative overflow-hidden rounded-2xl border transition-all duration-500 
                ${deal.highlight 
                  ? 'md:col-span-2 bg-orange-600 border-orange-400 hover:scale-[1.02]' 
                  : 'bg-zinc-900 border-zinc-800 hover:border-orange-500'}`}
            >
              {deal.label && (
                <div className="absolute top-3 left-3 bg-white text-black text-[10px] font-black px-2 py-1 rounded uppercase">
                  {deal.label}
                </div>
              )}

              <div className="p-6 flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                  <span className={`text-2xl font-black ${deal.highlight ? 'text-white' : 'text-orange-500'}`}>
                    #{deal.id}
                  </span>
                  <Tag size={20} className={deal.highlight ? 'text-white/50' : 'text-zinc-700'} />
                </div>

                <p className={`text-sm font-medium mb-6 ${deal.highlight ? 'text-orange-100' : 'text-zinc-400'}`}>
                  {deal.items}
                </p>

                <div className="mt-auto flex items-center justify-between">
                  <div>
                    <span className="block text-[10px] uppercase opacity-60">Price</span>
                    <span className="text-2xl font-black">Rs. {deal.price}</span>
                  </div>
                  <button
                    onClick={() => addDeal(deal.id, deal.price, deal.items)}
                    aria-label={`Add Deal ${deal.id} to cart`}
                    className={`flex items-center gap-2 px-4 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-transform hover:scale-105 ${
                      deal.highlight ? 'bg-white text-orange-600' : 'bg-orange-600 text-white'
                    }`}
                  >
                    <Plus size={18} /> Add
                  </button>
                </div>
              </div>

              {/* Hover Glow Effect (pointer-events-none so it never blocks the Add button) */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AllDeals;
