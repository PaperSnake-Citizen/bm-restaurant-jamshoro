import React, { useMemo, useState } from 'react';
import { Plus, Check } from 'lucide-react';
import { useCart } from './cartStore';
import { lineName, parseItem } from './menuParser';
import type { MenuItem } from './menuParser';
import { menu } from './restaurantData';

const MenuItemCard: React.FC<{ item: MenuItem }> = ({ item }) => {
  const { addItem } = useCart();
  const parsed = useMemo(() => parseItem(item), [item]);
  const [choiceIdx, setChoiceIdx] = useState(0);
  const [variantIdx, setVariantIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  // Couldn't read a price -> show the card without an Add button
  if (!parsed) {
    return (
      <div className="bg-zinc-900/50 border border-white/5 p-5 rounded-2xl flex justify-between items-center">
        <h4 className="text-white font-bold">{item.name}</h4>
        <span className="text-orange-500 font-black tabular-nums">Rs. {item.price}</span>
      </div>
    );
  }

  const choice = parsed.choices.length ? parsed.choices[choiceIdx] : undefined;
  const variant = parsed.variants[variantIdx];
  const needsPicker = parsed.choices.length > 0 || parsed.variants.length > 1;

  const add = () => {
    const name = lineName(parsed, choice, variant);
    addItem({ id: name, name, unitPrice: variant.price });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1000);
  };

  const addButton = (
    <button
      onClick={add}
      aria-label={`Add ${lineName(parsed, choice, variant)} to cart`}
      className={`shrink-0 flex items-center justify-center rounded-xl transition-colors ${
        justAdded ? 'bg-green-600 text-white' : 'bg-orange-600 hover:bg-orange-500 text-white'
      } ${needsPicker ? 'gap-2 px-4 py-3 font-black text-xs uppercase tracking-widest' : 'w-10 h-10'}`}
    >
      {justAdded ? <Check size={18} /> : <Plus size={18} />}
      {needsPicker && <span>{justAdded ? 'Added' : 'Add'}</span>}
    </button>
  );

  return (
    <div className="bg-zinc-900/50 border border-white/5 p-5 rounded-2xl group hover:bg-zinc-800 transition-colors">
      <div className="flex justify-between items-center gap-3">
        <div className="min-w-0">
          <h4 className="text-white font-bold group-hover:text-orange-500 transition-colors">{item.name}</h4>
          {item.note && <p className="text-[10px] text-zinc-500 font-bold uppercase">{item.note}</p>}
        </div>
        {!needsPicker && (
          <div className="flex items-center gap-3">
            <span className="text-orange-500 font-black tabular-nums">Rs. {variant.price}</span>
            {addButton}
          </div>
        )}
      </div>

      {needsPicker && (
        <div className="mt-4 space-y-3">
          {parsed.choices.length > 0 && (
            <select
              value={choiceIdx}
              onChange={(e) => setChoiceIdx(Number(e.target.value))}
              aria-label={`Choose option for ${item.name}`}
              className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
            >
              {parsed.choices.map((c, i) => (
                <option key={c} value={i}>
                  {c}
                </option>
              ))}
            </select>
          )}

          {parsed.variants.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {parsed.variants.map((v, i) => (
                <button
                  key={v.label}
                  onClick={() => setVariantIdx(i)}
                  aria-pressed={variantIdx === i}
                  className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors ${
                    variantIdx === i ? 'bg-orange-600 text-white' : 'bg-zinc-950 text-zinc-400 border border-white/10 hover:text-white'
                  }`}
                >
                  {v.label} <span className="tabular-nums opacity-80">Rs. {v.price}</span>
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="text-orange-500 font-black tabular-nums">Rs. {variant.price}</span>
            {addButton}
          </div>
        </div>
      )}
    </div>
  );
};

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState(menu[0]?.name ?? '');
  const current = menu.find((c) => c.name === activeCategory) ?? menu[0];

  return (
    <section id='menu' className="py-20 bg-zinc-950 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-white italic tracking-tighter mb-4">MENU</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {menu.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`flex items-center gap-2 px-5 py-2 rounded-xl font-bold text-xs uppercase tracking-widest transition-all ${
                  activeCategory === cat.name ? 'bg-orange-600 text-white shadow-lg' : 'bg-zinc-900 text-zinc-500 border border-white/5'
                }`}
              >
                <cat.icon size={18} />
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto items-start">
          {current.items.map((item) => (
            <MenuItemCard key={`${current.name}-${item.name}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
