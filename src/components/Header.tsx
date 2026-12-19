import React, { useState, useEffect } from 'react';
import { MessageCircle, MapPin, Menu, X } from 'lucide-react';
import CartButton from './CartButton';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappNumber = "923403108477"; //
  const message = encodeURIComponent("Hi B.M Restaurant! I'm looking at your menu and want to place an order.");

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/90 backdrop-blur-md py-2 shadow-2xl' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        
        {/* Branding */}
        <div className="flex flex-col cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <h1 className="text-2xl md:text-3xl font-black tracking-tighter text-white">
            B.M <span className="text-orange-500">RESTAURANT</span>
          </h1>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Open until 02:00 AM {/* */}
          </div>
        </div>

        {/* Desktop Navigation - These IDs must match your section IDs */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-white/90">
          <a href="#menu" className="hover:text-orange-500 transition-colors">Menu</a>
          <a href="#deals" className="hover:text-orange-500 transition-colors">Deals</a>
          <a 
            href="https://www.google.com/maps?q=B.M+Restaurant+Jamshoro" 
            target="_blank" 
            className="flex items-center gap-1 hover:text-orange-500 transition-colors"
          >
            <MapPin size={16} /> Jamshoro {/* */}
          </a>
        </nav>

        {/* WhatsApp CTA */}
        <div className="flex items-center gap-4">
          <CartButton className="bg-white/10 rounded-full p-3" />
          <a 
            href={`https://wa.me/${whatsappNumber}?text=${message}`}
            className="hidden sm:flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-full font-black text-xs transition-transform hover:scale-105"
          >
            <MessageCircle size={18} />
            ORDER NOW
          </a>
          
          <button 
            className="md:hidden text-white p-2 bg-white/10 rounded-lg"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-zinc-950 border-t border-white/5 p-8 flex flex-col gap-8 md:hidden animate-in fade-in slide-in-from-top-4">
          <a href="#menu" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-black text-white italic">THE MENU</a>
          <a href="#deals" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-black text-white italic">HOT DEALS</a>
          <a 
            href={`https://wa.me/${whatsappNumber}?text=${message}`}
            className="flex items-center justify-center gap-3 bg-green-600 text-white py-5 rounded-2xl font-black text-lg"
          >
            <MessageCircle size={24} /> ORDER ON WHATSAPP
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;