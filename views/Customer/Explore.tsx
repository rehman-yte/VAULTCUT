
import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Link } from 'react-router-dom';
import { Search, MapPin, Star, SlidersHorizontal, Map as MapIcon, Grid, LayoutList } from 'lucide-react';

export const Explore: React.FC = () => {
  const { shops } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  
  const approvedShops = shops.filter(s => s.status === 'approved');
  const filteredShops = approvedShops.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-12 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-3">
          <span className="text-[10px] uppercase tracking-[0.5em] text-gold font-black">CURATED FOR YOU</span>
          <h1 className="text-6xl font-serif italic tracking-tight">THE LOUNGE <br />DIRECTORY.</h1>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/40" size={18} />
            <input 
              type="text" 
              placeholder="Search by name or district..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-gold/20 focus:border-gold/50 outline-none transition-all placeholder:text-gray-600 font-medium"
            />
          </div>
          
          <div className="flex p-1.5 glass rounded-2xl">
            <button onClick={() => setView('grid')} className={`p-2.5 rounded-xl transition-all ${view === 'grid' ? 'bg-gold text-black' : 'text-gray-500'}`}><Grid size={18} /></button>
            <button onClick={() => setView('list')} className={`p-2.5 rounded-xl transition-all ${view === 'list' ? 'bg-gold text-black' : 'text-gray-500'}`}><LayoutList size={18} /></button>
          </div>

          <button className="flex items-center space-x-2 px-6 py-4 glass rounded-2xl text-sm font-bold text-gray-400 hover:text-white transition-all">
            <SlidersHorizontal size={18} />
            <span className="uppercase tracking-widest">Filters</span>
          </button>
        </div>
      </div>

      {/* Recommended Hero */}
      {filteredShops.length > 0 && searchTerm === '' && (
        <div className="relative h-[450px] rounded-[50px] overflow-hidden group">
          <img src={filteredShops[0].image} className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[3s]" alt="" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/20 to-transparent"></div>
          <div className="absolute inset-0 p-12 flex flex-col justify-center space-y-6 max-w-2xl">
             <div className="px-4 py-1.5 bg-gold text-black text-[10px] font-black uppercase tracking-widest rounded-full w-fit">Top Recommendation</div>
             <h2 className="text-6xl font-serif italic text-white">{filteredShops[0].name}</h2>
             <p className="text-gray-300 font-medium text-lg leading-relaxed">{filteredShops[0].address}</p>
             <Link 
              to={`/customer/shop/${filteredShops[0].id}`} 
              className="px-8 py-4 bg-white text-black font-black uppercase tracking-widest rounded-xl w-fit hover:bg-gold transition-colors"
             >
              Reserve Experience
             </Link>
          </div>
        </div>
      )}

      {/* Grid View */}
      <div className={`grid gap-10 ${view === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
        {filteredShops.map(shop => (
          <Link 
            key={shop.id} 
            to={`/customer/shop/${shop.id}`}
            className={`group block glass rounded-[40px] overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-gold/5 ${view === 'list' ? 'flex items-center h-64' : ''}`}
          >
            <div className={`relative overflow-hidden ${view === 'list' ? 'w-1/3 h-full' : 'h-72'}`}>
              <img 
                src={shop.image} 
                alt={shop.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s]" 
              />
              <div className="absolute top-6 right-6 bg-charcoal/80 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center shadow-sm border border-white/10">
                <Star className="text-gold mr-1.5" size={14} fill="currentColor" />
                <span className="text-sm font-black text-white">{shop.rating}</span>
              </div>
            </div>
            
            <div className={`p-8 space-y-4 ${view === 'list' ? 'flex-grow' : ''}`}>
              <div className="space-y-1">
                <h3 className="text-2xl font-serif italic text-white group-hover:text-gold transition-colors">{shop.name}</h3>
                <div className="flex items-center text-gray-500 text-sm font-medium uppercase tracking-widest">
                  <MapPin size={14} className="mr-2 text-gold opacity-50" />
                  <span className="truncate">{shop.address.split(',')[1] || shop.address}</span>
                </div>
              </div>
              
              <div className="pt-2 flex flex-wrap gap-2">
                {shop.services.slice(0, 3).map(s => (
                  <span key={s.id} className="px-3 py-1 bg-white/5 text-gray-400 text-[10px] font-black uppercase tracking-widest rounded-lg border border-white/5">
                    {s.name}
                  </span>
                ))}
                {shop.services.length > 3 && (
                  <span className="px-3 py-1 bg-white/5 text-gold text-[10px] font-black uppercase tracking-widest rounded-lg border border-gold/10">
                    +{shop.services.length - 3} More
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredShops.length === 0 && (
        <div className="text-center py-40 glass rounded-[50px]">
          <Search size={64} className="mx-auto text-gold/10 mb-8" />
          <h3 className="text-3xl font-serif italic text-gray-500">No lounges found matching your criteria.</h3>
          <p className="text-gray-600 mt-2 font-medium uppercase tracking-widest text-sm">Try broadening your search.</p>
        </div>
      )}
    </div>
  );
};
