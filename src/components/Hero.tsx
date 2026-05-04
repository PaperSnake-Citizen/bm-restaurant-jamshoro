import React from 'react';
import { ChevronRight, Flame } from 'lucide-react';

const Hero: React.FC = () => {
  const whatsappNumber = "923403108477";
  const orderMessage = encodeURIComponent("Hi B.M Restaurant! I'm starving. I'd like to order one of your signature deals!");

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black pt-28 md:pt-0 flex items-center">
      
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80" 
          alt="Sizzling Handi" 
          className="h-full w-full object-cover opacity-60"
        />
        {/* Radical Gradient for Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>

      {/* Content Container */}
      {/* FIX 3: Removed h-full as min-h-screen handles height. Content will naturally center. */}
      <div className="relative z-10 container mx-auto px-4 flex flex-col justify-center items-start">
        
        {/* Animated Badge */}
        <div className="flex items-center gap-2 bg-orange-500/20 border border-orange-500/50 text-orange-500 px-4 py-1.5 rounded-full mb-6 animate-bounce">
          <Flame size={16} fill="currentColor" />
          <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">Jamshoro's #1 Rated Handi & Pizza</span>
        </div>

        {/* Shocking Headline */}
        {/* FIX 4: Adjusted text size on mobile (text-4xl) to prevent horizontal scrolling or weird breaks */}
        <h2 className="text-4xl md:text-8xl font-black text-white leading-[0.9] mb-4 tracking-tighter">
          CRAVINGS <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-400">
            UNLEASHED.
          </span>
        </h2>

        {/* Headline Description */}
        {/* FIX 5: Use text-base/md on mobile and text-xl on md+ for readability */}
        <p className="max-w-xl text-gray-300 text-base md:text-xl mb-10 leading-relaxed">
          From the sizzling <span className="text-white font-semibold">Chicken White Handi</span> in a clay pot to our legendary 
          <span className="text-white font-semibold"> Crown Pizza</span>. Experience the name of quality in every bite.
        </p>

        {/* Dual Call-to-Action Buttons */}
        {/* FIX 6: Add bottom padding (pb-20) to ensure content doesn't hit the bottom of the screen */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pb-20 md:pb-0">
          <a 
            href={`https://wa.me/${whatsappNumber}?text=${orderMessage}`}
            className="flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-500 text-white text-lg font-bold px-8 py-4 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(234,88,12,0.4)]"
          >
            ORDER NOW <ChevronRight size={20} />
          </a>
          
          <a 
            href="#menu"
            className="flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-lg font-bold px-8 py-4 rounded-xl transition-all border border-white/10"
          >
            VIEW FULL MENU
          </a>
        </div>

        {/* Social Proof Snippet */}
        {/* FIX 7: Added sm:hidden on the full snippet or adjusted spacing. This view is best on desktop. */}
        <div className="mt-12 hidden md:flex items-center gap-4 text-white/60">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-10 w-10 rounded-full border-2 border-black bg-gray-800" />
            ))}
          </div>
          <p className="text-sm">
            <span className="text-orange-400 font-bold">700+</span> Customers Served in Sindh University Society
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      {/* FIX 8: Use hidden md:block so this doesn't clutter small mobile screens */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/30 hidden md:block">
        <div className="w-1 h-12 bg-gradient-to-b from-white/50 to-transparent rounded-full" />
      </div>
    </section>
  );
};

export default Hero;