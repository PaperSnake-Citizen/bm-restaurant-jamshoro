import React from 'react';
import { Tag, Utensils} from 'lucide-react';

const AllDeals: React.FC = () => {
  const whatsappNumber = "923403108477";

  const allDeals = [
    { id: 1, price: "1800", items: "1 Chicken Tikka, 2 Chicken Roll, 1 Plate Reshmi Kabab, 5 Plain Paratha, 1.5 Ltr Cold Drink", highlight: false },
    { id: 2, price: "1000", items: "Chicken Tikka, 2 Chicken Roll, 2 Plain Paratha, 1 Ltr Cold Drink", highlight: false },
    { id: 3, price: "800", items: "1 Chicken Tikka, 2 Chicken Roll, Buddy Pack Drink", highlight: false },
    { id: 4, price: "1400", items: "2 Zinger Burger, 1 Qtr Broast, 1 Ltr Cold Drink", highlight: true, label: "Customer Favorite" },
    { id: 5, price: "2500", items: "Full Chicken Handi, 15 Chapati, 1.5 Ltr Cold Drink", highlight: true, label: "Family Feast" },
    { id: 6, price: "1500", items: "Half Chicken Handi, 10 Chapati, 1 Ltr Cold Drink", highlight: false },
    { id: 7, price: "1250", items: "3 Small Pizza (Any Flavor), 1 Ltr Cold Drink", highlight: true, label: "Pizza Party" },
  ];

  const sendOrder = (id: number, price: string) => {
    const text = encodeURIComponent(`Hi B.M Restaurant! I'd like to order Deal ${id} (Rs. ${price}). Please confirm my order!`);
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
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
          {allDeals.map((deal) => (
            <div 
              key={deal.id}
              onClick={() => sendOrder(deal.id, deal.price)}
              className={`cursor-pointer group relative overflow-hidden rounded-2xl border transition-all duration-500 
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
                  <div className={`p-3 rounded-xl transition-transform group-hover:rotate-12 ${deal.highlight ? 'bg-white text-orange-600' : 'bg-orange-600 text-white'}`}>
                    <Utensils size={18} />
                  </div>
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AllDeals;