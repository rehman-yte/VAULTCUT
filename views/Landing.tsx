
import React from 'react';
import { Link } from 'react-router-dom';
import { Scissors, ShieldCheck, Clock, MapPin, ChevronRight, Star, Sparkles } from 'lucide-react';

export const Landing: React.FC = () => {
  return (
    <div className="space-y-40 pb-40">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-20 scale-105"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-transparent to-charcoal"></div>
        
        <div className="relative z-10 text-center space-y-12 max-w-5xl px-6">
          <div className="inline-flex items-center space-x-3 px-4 py-2 glass rounded-full mb-4 animate-pulse">
            <Sparkles size={14} className="text-gold" />
            <span className="text-[10px] uppercase tracking-[0.3em] font-black text-gold">The pinnacle of grooming</span>
          </div>
          
          <h1 className="text-7xl md:text-[120px] font-serif italic leading-[0.85] tracking-tight">
            BOOK <span className="text-gold-gradient">GROOMING</span>. <br />
            NOT UNCERTAINTY.
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed">
            VaultCut connects the modern connoisseur with elite, verified grooming professionals. Experience precision on demand.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 pt-8">
            <Link to="/signup" className="group px-12 py-6 bg-gold text-black text-lg font-black rounded-2xl shadow-2xl shadow-gold/20 hover:scale-105 transition-all flex items-center justify-center">
              RESERVE NOW <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/signup?role=barber" className="px-12 py-6 glass text-white text-lg font-black rounded-2xl hover:bg-white/10 transition-colors">
              FOR VENDORS
            </Link>
          </div>
        </div>
        
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 opacity-50">
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Scroll to explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent"></div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-16">
        {[
          { icon: ShieldCheck, title: 'VERIFIED MASTERS', desc: 'Every barber on our platform undergoes a rigorous quality and hygiene audit.' },
          { icon: Clock, title: 'REAL-TIME ACCESS', desc: 'No phone calls. See exact availability and secure your slot in three taps.' },
          { icon: MapPin, title: 'ELITE LOCATIONS', desc: 'Discover premium grooming lounges in Manhattan’s most prestigious districts.' }
        ].map((item, i) => (
          <div key={i} className="space-y-6 group">
            <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-gold group-hover:gold-gradient group-hover:text-black transition-all duration-500">
              <item.icon size={28} />
            </div>
            <h3 className="text-2xl font-black tracking-widest uppercase font-serif italic text-gold">{item.title}</h3>
            <p className="text-gray-500 leading-relaxed font-medium">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Featured Shops (Peek) */}
      <section className="space-y-20 px-6 max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <span className="text-[10px] uppercase tracking-[0.5em] text-gold font-black">CURATED SELECTION</span>
            <h2 className="text-5xl md:text-7xl font-serif italic leading-none">THE VAULT LIST.</h2>
          </div>
          <Link to="/signup" className="text-gold font-black uppercase tracking-widest hover:underline flex items-center">
            View All Lounges <ChevronRight className="ml-1" size={20} />
          </Link>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          {[
            { name: 'The Regency Parlor', img: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1200', location: 'Madison Avenue' },
            { name: 'Sovereign Barber Co.', img: 'https://images.unsplash.com/photo-1621605815841-205167b07541?auto=format&fit=crop&q=80&w=1200', location: 'NoHo, Bond St' }
          ].map((shop, i) => (
            <div key={i} className="group relative overflow-hidden rounded-[40px] aspect-[16/10]">
              <img src={shop.img} alt={shop.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-90"></div>
              <div className="absolute bottom-10 left-10 space-y-2">
                <div className="flex items-center space-x-2 text-gold">
                  <Star fill="currentColor" size={12} />
                  <span className="text-xs font-black tracking-widest uppercase">4.9 RATING</span>
                </div>
                <h3 className="text-4xl font-serif italic text-white">{shop.name}</h3>
                <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">{shop.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Experience */}
      <section className="px-6 max-w-6xl mx-auto">
        <div className="glass rounded-[60px] p-16 md:p-32 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10 space-y-12">
            <h2 className="text-5xl md:text-8xl font-serif italic tracking-tighter">REDISCOVER <br /><span className="text-gold-gradient">THE CHAIR.</span></h2>
            <p className="text-xl text-gray-400 max-w-xl mx-auto font-medium">
              Join the network of thousands of high-performers who trust VaultCut for their weekly grooming rituals.
            </p>
            <Link to="/signup" className="inline-block px-14 py-6 bg-white text-black text-xl font-black rounded-2xl hover:bg-gold transition-colors">
              JOIN THE NETWORK
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
