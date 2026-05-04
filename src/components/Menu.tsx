import React, { useState } from 'react';
import { ScrollText, Flame, Pizza, Drumstick, CupSoda, UtensilsCrossed } from 'lucide-react';

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Chicken Rolls');

  const menuData: Record<string, { icon: React.ReactNode, items: { name: string, price: string, note?: string }[] }> = {
    "Chicken Rolls": {
      icon: <ScrollText size={18} />,
      items: [
        { name: "Chicken Chatni Roll", price: "220" }, { name: "Chicken Ketchup Roll", price: "220" },
        { name: "Chicken Spicy Roll", price: "220" }, { name: "Chicken Mayo Roll", price: "250" },
        { name: "Chicken Garlic Mayo Roll", price: "250" }, { name: "Chicken Cheese Roll", price: "250" },
        { name: "Chicken Bar B Q Sauce Roll", price: "250" }, { name: "Chicken Malai Boti Roll", price: "250" },
        { name: "Chicken Reshmi Kabab Roll", price: "250" }, { name: "Chicken Broast Roll", price: "250" },
        { name: "Vegetable Chatni Roll", price: "150" }, { name: "Vegetable Mayo Roll", price: "200" },
        { name: "Vegetable Cheese Mayo Roll", price: "250" }
      ]
    },
    "Pizza & Sides": {
      icon: <Pizza size={18} />,
      items: [
        { name: "Chicken Tikka / Fajita / Bar B Q", price: "400 / 800 / 1400", note: "S / M / L" },
        { name: "Bone Fire / Behari Kabab", price: "400 / 1000 / 1500" },
        { name: "Mughli Chicken / Cheese Lover", price: "400 / 1000 / 1500" },
        { name: "Crown / Supreme / Extreme", price: "1000 / 1500", note: "M / L Only" },
        { name: "Mexican Sandwich / Tako", price: "500" },
        { name: "Spin Roll (4pc)", price: "250" }, { name: "Pasta", price: "350" }, { name: "Pizza Fries", price: "350" }
      ]
    },
    "BBQ & Fast Food": {
      icon: <Drumstick size={18} />,
      items: [
        { name: "Chicken Boti Plate", price: "500" }, { name: "Chicken Green Boti Plate", price: "600" },
        { name: "Chicken Malai Boti Plate", price: "600" }, { name: "Chicken Tikka (L/C)", price: "380" },
        { name: "Chicken Malai Tikka", price: "450" }, { name: "Chicken Green Tikka", price: "450" },
        { name: "Chicken Reshmi Kabab (Plate)", price: "600" }, { name: "Chicken Gola Kabab (Plate)", price: "700" },
        { name: "Chicken Zinger / Cheese Zinger", price: "400 / 450" },
        { name: "Chicken Burger / Cheese Burger", price: "350 / 400" },
        { name: "Chicken Broast Quarter", price: "500" },
        { name: "Club Sandwich / Cheese Club", price: "500 / 600" }
      ]
    },
    "Handi & Karhai": {
      icon: <Flame size={18} />,
      items: [
        { name: "Chicken Red / White / Paneer", price: "1200 / 2100", note: "Half / Full" },
        { name: "Chicken Kofta / Achari / Makhni", price: "1200 / 2100" },
        { name: "Chicken Handi Biryani", price: "800 / 1500" },
        { name: "Makhni Daal Handi", price: "650 / 1200" },
        { name: "Chicken Karhai (Red/White/Green)", price: "1000 / 2000" },
        { name: "Chicken Karhai (Balochi/Achari)", price: "1000 / 2000" },
        { name: "Mutton Karhai (White/Red/Achari)", price: "1800 / 3500" }
      ]
    },
    "Juices & Shakes": {
      icon: <CupSoda size={18} />,
      items: [
        { name: "Pineapple / Pomegranate", price: "300" },
        { name: "Banana / Cheeku / Papeeta / Mango", price: "150" },
        { name: "Falsa / Apple / Grape Fruit / Anaar", price: "200" },
        { name: "Peach / Grapes / Red Grapes", price: "200" },
        { name: "Dates + Injeer Shake", price: "200" },
        { name: "Fresh Lime / Buddy Pack", price: "70" },
        { name: "Cold Drink (1 Ltr / 1.5 Ltr)", price: "150 / 200" }
      ]
    },
    "Breakfast & Extras": {
      icon: <UtensilsCrossed size={18} />,
      items: [
        { name: "Paratha / Puri", price: "60 / 50" },
        { name: "Egg Omlet / Half Fry", price: "80 / 70" },
        { name: "Chola (Half) / Yoghurt", price: "120 / 100" },
        { name: "Special Tea / Lassi", price: "90 / 100" },
        { name: "Aloo Paratha / Aloo Cheese", price: "250 / 300" },
        { name: "Biryani (Single/Double/1KG)", price: "200 / 250 / 500" },
        { name: "Raita / Ketchup", price: "50 / 100" },
        { name: "Custard / Kheer Mix", price: "100" }
      ]
    }
  };

  return (
    <section id='menu' className="py-20 bg-zinc-950 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-white italic tracking-tighter mb-4">MENU</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {Object.keys(menuData).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-2 px-5 py-2 rounded-xl font-bold text-xs uppercase tracking-widest transition-all ${
                  activeCategory === cat ? 'bg-orange-600 text-white shadow-lg' : 'bg-zinc-900 text-zinc-500 border border-white/5'
                }`}
              >
                {menuData[cat].icon}
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {menuData[activeCategory].items.map((item, idx) => (
            <div key={idx} className="bg-zinc-900/50 border border-white/5 p-5 rounded-2xl flex justify-between items-center group hover:bg-zinc-800 transition-colors">
              <div>
                <h4 className="text-white font-bold group-hover:text-orange-500 transition-colors">{item.name}</h4>
                {item.note && <p className="text-[10px] text-zinc-500 font-bold uppercase">{item.note}</p>}
              </div>
              <span className="text-orange-500 font-black tabular-nums">Rs. {item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;