
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Star, MapPin, Clock, Calendar, ChevronLeft, CheckCircle2, ShieldCheck, Heart, Share2, Info } from 'lucide-react';
import { Service } from '../../types';

export const ShopDetail: React.FC = () => {
  const { id } = useParams();
  const { shops, bookAppointment, currentUser } = useApp();
  const navigate = useNavigate();
  const shop = shops.find(s => s.id === id);

  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  if (!shop) return <div className="p-40 text-center font-serif italic text-3xl">Lounge Profile Not Found</div>;

  const timeSlots = [
    '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
  ];

  const handleBook = () => {
    if (!selectedService || !selectedTime || !currentUser) return;
    bookAppointment({
      customerId: currentUser.id,
      shopId: shop.id,
      serviceId: selectedService.id,
      date: selectedDate,
      time: selectedTime,
      totalPrice: selectedService.price
    });
    setStep(3);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-12 space-y-12 pb-40">
      {step < 3 && (
        <button onClick={() => step === 1 ? navigate('/customer') : setStep(1)} className="flex items-center text-gray-500 hover:text-gold uppercase tracking-[0.3em] font-black text-[10px] transition-colors">
          <ChevronLeft size={16} className="mr-2" /> Back to discovery
        </button>
      )}

      {step === 1 && (
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-16">
            {/* Shop Header */}
            <div className="space-y-8">
              <div className="relative h-[500px] w-full rounded-[60px] overflow-hidden shadow-2xl">
                <img src={shop.image} className="w-full h-full object-cover" alt={shop.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent"></div>
                
                <div className="absolute top-10 right-10 flex space-x-4">
                  <button className="p-4 glass rounded-2xl text-white hover:text-gold transition-colors"><Heart size={20} /></button>
                  <button className="p-4 glass rounded-2xl text-white hover:text-gold transition-colors"><Share2 size={20} /></button>
                </div>

                <div className="absolute bottom-12 left-12 space-y-4">
                   <div className="flex items-center space-x-3">
                     <div className="px-4 py-1.5 bg-gold text-black text-[10px] font-black uppercase tracking-widest rounded-full">Elite Member</div>
                     <div className="flex items-center space-x-2 text-gold">
                       <Star fill="currentColor" size={14} />
                       <span className="text-sm font-black tracking-widest uppercase">{shop.rating} ({shop.reviewsCount})</span>
                     </div>
                   </div>
                   <h1 className="text-7xl font-serif italic text-white tracking-tight">{shop.name}</h1>
                   <div className="flex items-center text-gray-300 font-bold uppercase tracking-widest text-xs">
                     <MapPin className="mr-2 text-gold" size={16} /> {shop.address}
                   </div>
                </div>
              </div>

              {/* Gallery Peek */}
              <div className="flex space-x-6 overflow-x-auto pb-4 no-scrollbar">
                {shop.gallery.map((img, i) => (
                  <img key={i} src={img} className="h-40 w-60 object-cover rounded-[24px] shrink-0 border border-white/10 hover:border-gold transition-colors cursor-pointer" alt="" />
                ))}
              </div>
            </div>

            {/* Menu */}
            <div className="space-y-10">
              <div className="flex items-end justify-between">
                <h2 className="text-5xl font-serif italic tracking-tight">THE MENU.</h2>
                <span className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Tax & Service Included</span>
              </div>
              
              <div className="grid gap-6">
                {shop.services.map(service => (
                  <button
                    key={service.id}
                    onClick={() => setSelectedService(service)}
                    className={`flex items-center justify-between p-10 rounded-[40px] border-2 transition-all duration-500 group text-left ${
                      selectedService?.id === service.id 
                        ? 'border-gold bg-gold/5 shadow-2xl shadow-gold/10' 
                        : 'border-white/5 glass hover:border-white/20'
                    }`}
                  >
                    <div className="space-y-3 max-w-lg">
                      <div className="flex items-center space-x-3">
                        <span className="text-[10px] uppercase tracking-widest text-gold font-black opacity-60">{service.category}</span>
                        <div className="w-1 h-1 bg-white/20 rounded-full"></div>
                        <span className="text-[10px] uppercase tracking-widest text-gray-500 font-black">{service.duration} MIN</span>
                      </div>
                      <h3 className="text-3xl font-serif italic text-white group-hover:text-gold transition-colors">{service.name}</h3>
                      <p className="text-gray-500 font-medium leading-relaxed">{service.description}</p>
                    </div>
                    <div className="text-4xl font-serif italic text-gold-gradient">${service.price}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="lg:sticky lg:top-32 h-fit space-y-10">
            <div className="glass p-10 rounded-[50px] border-white/10 space-y-10">
              <div className="space-y-2">
                <h3 className="text-2xl font-serif italic text-white">RESERVATION.</h3>
                <p className="text-gray-500 text-[10px] uppercase tracking-widest font-black">Elite Member Access Only</p>
              </div>

              <div className="space-y-8">
                {selectedService ? (
                  <div className="space-y-8">
                    <div className="space-y-4">
                      <div className="flex justify-between text-sm font-bold uppercase tracking-widest text-gray-400">
                        <span>Selected Service</span>
                        <span className="text-white">{selectedService.name}</span>
                      </div>
                      <div className="flex justify-between text-sm font-bold uppercase tracking-widest text-gray-400">
                        <span>Duration</span>
                        <span className="text-white">{selectedService.duration} Mins</span>
                      </div>
                    </div>
                    
                    <div className="h-[1px] bg-white/5"></div>
                    
                    <div className="flex justify-between items-end">
                      <span className="text-gray-500 font-black uppercase tracking-widest text-[10px]">Total Investment</span>
                      <span className="text-5xl font-serif italic text-gold-gradient">${selectedService.price}</span>
                    </div>

                    <button 
                      onClick={() => setStep(2)}
                      className="w-full py-6 gold-gradient text-black rounded-[24px] font-black uppercase tracking-[0.3em] text-sm shadow-xl shadow-gold/20 hover:scale-[1.03] transition-all"
                    >
                      CHOOSE TIME
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-20 space-y-6">
                    <div className="w-20 h-20 glass rounded-3xl flex items-center justify-center mx-auto text-gold/20">
                      <Info size={36} />
                    </div>
                    <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] leading-relaxed">
                      Please select a service from <br /> the menu to initiate booking.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-4 p-6 glass rounded-[32px] border-gold/10">
              <div className="w-12 h-12 gold-gradient rounded-2xl flex items-center justify-center text-black shadow-lg shadow-gold/10">
                <ShieldCheck size={24} />
              </div>
              <div className="flex-grow">
                <h4 className="text-xs font-black uppercase tracking-widest text-gold">Vault Guaranteed</h4>
                <p className="text-[10px] text-gray-500 font-medium mt-1">Authentic quality audit passed.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="max-w-4xl mx-auto space-y-16 py-12">
          <div className="text-center space-y-6">
            <span className="text-[10px] uppercase tracking-[0.5em] text-gold font-black">Availability</span>
            <h2 className="text-7xl font-serif italic text-white tracking-tighter leading-none">THE CALENDAR.</h2>
            <p className="text-gray-500 font-medium text-xl">Confirm your presence at {shop.name}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            <div className="glass p-10 rounded-[50px] space-y-8">
              <h3 className="text-2xl font-serif italic text-gold">Date Selection</h3>
              <div className="grid grid-cols-4 gap-4">
                 {[0, 1, 2, 3, 4, 5, 6].map(offset => {
                    const date = new Date();
                    date.setDate(date.getDate() + offset);
                    const iso = date.toISOString().split('T')[0];
                    const active = selectedDate === iso;
                    return (
                      <button 
                        key={iso}
                        onClick={() => setSelectedDate(iso)}
                        className={`p-4 rounded-2xl border transition-all flex flex-col items-center ${active ? 'bg-gold border-gold text-black shadow-xl shadow-gold/10 scale-105' : 'glass border-white/5 text-gray-400 hover:border-white/20'}`}
                      >
                         <span className="text-[8px] uppercase tracking-widest font-black opacity-60 mb-1">{date.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                         <span className="text-lg font-black">{date.getDate()}</span>
                      </button>
                    )
                 })}
              </div>
            </div>

            <div className="glass p-10 rounded-[50px] space-y-8">
              <h3 className="text-2xl font-serif italic text-gold">Time Protocols</h3>
              <div className="grid grid-cols-3 gap-4">
                {timeSlots.map(time => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all border ${
                      selectedTime === time ? 'bg-gold border-gold text-black shadow-xl shadow-gold/10 scale-105' : 'glass border-white/5 text-gray-400 hover:border-white/20'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button 
            disabled={!selectedTime}
            onClick={handleBook}
            className="w-full py-8 gold-gradient text-black rounded-[30px] font-black uppercase tracking-[0.4em] text-lg shadow-2xl shadow-gold/30 hover:scale-[1.02] disabled:opacity-20 transition-all"
          >
            CONFIRM APPOINTMENT
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="max-w-2xl mx-auto text-center space-y-12 py-20 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-gold/10 blur-[120px] rounded-full"></div>
          
          <div className="w-32 h-32 gold-gradient text-black rounded-[40px] flex items-center justify-center mx-auto shadow-2xl shadow-gold/20 transform rotate-12">
            <CheckCircle2 size={64} />
          </div>
          
          <div className="space-y-6 relative z-10">
            <h2 className="text-6xl md:text-8xl font-serif italic text-white tracking-tighter">SUCCESS.</h2>
            <p className="text-gray-400 text-xl font-medium max-w-md mx-auto leading-relaxed">Your reservation has been encrypted and sent to the lounge manager.</p>
          </div>
          
          <div className="glass p-12 rounded-[50px] border-white/10 text-left space-y-6 relative z-10">
            <div className="flex justify-between items-end border-b border-white/5 pb-4">
              <span className="text-gray-500 font-black uppercase tracking-widest text-[10px]">Lounge</span>
              <span className="text-2xl font-serif italic text-white">{shop.name}</span>
            </div>
            <div className="flex justify-between items-end border-b border-white/5 pb-4">
              <span className="text-gray-500 font-black uppercase tracking-widest text-[10px]">Master Service</span>
              <span className="text-xl font-serif italic text-white">{selectedService?.name}</span>
            </div>
            <div className="flex justify-between items-end">
              <span className="text-gray-500 font-black uppercase tracking-widest text-[10px]">Protocols</span>
              <span className="text-xl font-serif italic text-gold">{selectedDate} @ {selectedTime}</span>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6">
             <button 
              onClick={() => navigate('/customer/bookings')}
              className="flex-1 py-6 glass text-white rounded-[24px] font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-all"
            >
              MY RECORDS
            </button>
            <button 
              onClick={() => navigate('/customer')}
              className="flex-1 py-6 bg-white text-black rounded-[24px] font-black uppercase tracking-widest text-xs hover:bg-gold transition-all"
            >
              FINISH
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
