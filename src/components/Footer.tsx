import React from 'react';
import { MapPin, Phone, Clock, MessageSquare, ExternalLink } from 'lucide-react';

const Footer: React.FC = () => {
  const whatsappNumber = "923403108477"; // Verified from Maps data

  const deliveryRates = [
    { range: "0 to 2 Kilometers", price: "50" },
    { range: "2 to 4 Kilometers", price: "100" },
    { range: "5 to 7 Kilometers", price: "200" },
  ]; // Sourced from menu page 1.jpg

  return (
    <footer className="bg-zinc-950 pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand & Verification */}
          <div className="lg:col-span-1">
            <h3 className="text-3xl font-black text-white mb-6 tracking-tighter italic">
              B.M <span className="text-orange-500">RESTAURANT</span>
            </h3>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6">
              "The Name of Quality" in Jamshoro. Focused on serving authentic flavors directly to your doorstep in the Sindh University Society.
            </p>
            <div className="flex items-center gap-2 text-xs font-bold text-green-500 bg-green-500/10 w-fit px-3 py-1.5 rounded-full">
              <MessageSquare size={14} /> WHATSAPP ONLY BUSINESS
            </div>
          </div>

          {/* Location Details */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-[10px]">Location</h4>
            <div className="flex items-start gap-3 text-zinc-400">
              <MapPin className="text-orange-500 shrink-0" size={18} />
              <p className="text-sm">
                C76C+76X, Phase - I <br />
                Sindh University Employees CHS, <br />
                Jamshoro, Pakistan
              </p>
            </div>
          </div>

          {/* Delivery Transparency */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-[10px]">Delivery Charges</h4>
            <ul className="space-y-3">
              {deliveryRates.map((rate, i) => (
                <li key={i} className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                  <span className="text-zinc-500">{rate.range}</span>
                  <span className="text-white font-bold">Rs. {rate.price}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-[10px]">Kitchen Hours</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-white">
                <Clock className="text-orange-500" size={18} />
                <span className="text-sm font-medium">07:00 AM — 02:00 AM</span>
              </div>
              <a 
                href={`https://wa.me/${whatsappNumber}`}
                className="flex items-center gap-3 text-xl font-black text-white hover:text-orange-500 transition-colors"
              >
                <Phone size={20} className="text-orange-500" />
                0340-3108477
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Google Maps Link */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-zinc-600">
          <p>© 2026 B.M Restaurant & Fast Food Jamshoro</p>
          <a 
            href="https://www.google.com/maps?q=B.M+Restaurant+Jamshoro" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-white transition-colors"
          >
            Find us on Google Maps <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;