import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

const Review: React.FC = () => {
  const reviews = [
    {
      name: "Saif Shaikh",
      status: "Local Guide",
      comment: "Food is tasty and the price is also pretty good. The handi biryani is the best! Service is also good.",
      rating: 5,
      highlight: true
    },
    {
      name: "Memoona",
      status: "Local Guide",
      comment: "Biryani was good and spicy! A solid spot in Sindh University Society for a quick flavorful bite.",
      rating: 4,
      highlight: false
    },
    {
      name: "Customer Review",
      status: "Verified Guest",
      comment: "When it first opened, it was the best place for Fast Food in the society. Now they have expanded with so much variety!",
      rating: 4,
      highlight: false
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-black relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-900/10 via-transparent to-transparent opacity-50" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-orange-500 mb-2">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              <span className="text-sm font-bold ml-2">3.8/5 (708+ Reviews)</span>
            </div>
            <h2 className="text-5xl font-black text-white italic tracking-tighter">
              VOICES OF <br /> <span className="text-orange-600">JAMSHORO</span>
            </h2>
          </div>
          <div className="bg-zinc-900/50 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
            <p className="text-zinc-400 text-sm max-w-xs">
              "We've served thousands of students and families in <span className="text-white">Sindh University Society</span>. Quality is our signature."
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <div 
              key={idx} 
              className={`p-8 rounded-3xl border transition-all duration-500 hover:-translate-y-2 ${
                rev.highlight 
                ? 'bg-orange-600 border-orange-400 shadow-[0_20px_50px_rgba(234,88,12,0.3)]' 
                : 'bg-zinc-900 border-zinc-800 hover:border-orange-500/50'
              }`}
            >
              <Quote className={`mb-4 ${rev.highlight ? 'text-white/40' : 'text-orange-500/40'}`} size={32} />
              
              <p className={`text-lg leading-relaxed mb-8 ${rev.highlight ? 'text-white font-medium' : 'text-zinc-300'}`}>
                "{rev.comment}"
              </p>

              <div className="flex items-center gap-4 mt-auto">
                <div className={`h-12 w-12 rounded-full flex items-center justify-center font-bold text-lg ${
                  rev.highlight ? 'bg-white text-orange-600' : 'bg-orange-600 text-white'
                }`}>
                  {rev.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <h4 className="font-bold text-white">{rev.name}</h4>
                    <CheckCircle2 size={14} className="text-blue-400" />
                  </div>
                  <p className="text-xs text-zinc-500 uppercase tracking-widest">{rev.status}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <a target='_blank' href='https://www.google.com/maps/place/B.M+Restaurant/@25.4105471,68.2696223,705m/data=!3m1!1e3!4m17!1m8!3m7!1s0x394c79647c5705db:0x637594c5cf5bac0!2sB.M+Restaurant!8m2!3d25.4107475!4d68.2706164!10e9!16s%2Fg%2F11cmdfjkrn!3m7!1s0x394c79647c5705db:0x637594c5cf5bac0!8m2!3d25.4107475!4d68.2706164!9m1!1b1!16s%2Fg%2F11cmdfjkrn?entry=ttu&g_ep=EgoyMDI2MDQyOS4wIKXMDSoASAFQAw%3D%3D'>
          <button className="text-zinc-500 hover:text-white transition-colors text-sm underline underline-offset-8 decoration-orange-500/50">
            View all 708 Google Maps Reviews
          </button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Review;