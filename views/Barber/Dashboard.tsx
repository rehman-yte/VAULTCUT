
import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, XCircle, Clock, DollarSign, Users, Calendar, TrendingUp, Scissors } from 'lucide-react';

export const BarberDashboard: React.FC = () => {
  const { bookings, shops, currentUser, updateBookingStatus, users } = useApp();
  const shop = shops.find(s => s.ownerId === currentUser?.id);
  
  const shopBookings = bookings
    .filter(b => b.shopId === shop?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const pendingCount = shopBookings.filter(b => b.status === 'pending').length;
  const totalEarnings = shopBookings
    .filter(b => b.status === 'completed')
    .reduce((sum, b) => sum + b.totalPrice, 0);

  const StatCard = ({ icon: Icon, label, value, color, secondary }: any) => (
    <div className="glass p-10 rounded-[40px] border-white/5 space-y-6 group hover:border-gold/30 transition-all duration-500">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-charcoal shadow-lg shadow-gold/10 ${color}`}>
        <Icon size={28} />
      </div>
      <div className="space-y-1">
        <div className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em]">{label}</div>
        <div className="text-4xl font-serif italic text-white group-hover:text-gold transition-colors">{value}</div>
      </div>
      <div className="text-[10px] text-gray-600 font-black uppercase tracking-widest">{secondary}</div>
    </div>
  );

  return (
    <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-12 space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-3">
          <span className="text-[10px] uppercase tracking-[0.5em] text-gold font-black">Elite Dashboard</span>
          <h1 className="text-6xl font-serif italic tracking-tight">{shop?.name || 'MANAGEMENT'}.</h1>
          <p className="text-gray-500 font-medium tracking-widest uppercase text-xs">Verified Status: <span className="text-gold">{shop?.status === 'approved' ? 'AUTHENTICATED' : 'UNDER REVIEW'}</span></p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="px-6 py-4 glass text-white text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-colors">Export Ledger</button>
          <button className="px-6 py-4 gold-gradient text-black text-xs font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-gold/20 hover:scale-105 transition-transform">Withdraw Funds</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <StatCard icon={Clock} label="Pending Requests" value={pendingCount} color="gold-gradient" secondary="Active notifications" />
        <StatCard icon={TrendingUp} label="Total Revenue" value={`$${totalEarnings}`} color="bg-white" secondary="Past 30 days" />
        <StatCard icon={Users} label="Total Clientele" value={shopBookings.length} color="gold-gradient" secondary="Verified members" />
      </div>

      <div className="glass rounded-[50px] border-white/5 overflow-hidden">
        <div className="p-10 border-b border-white/5 flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-serif italic text-white">RECENT ACTIVITY.</h2>
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Real-time booking registry</p>
          </div>
          <Calendar size={24} className="text-gold/30" />
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/2 bg-charcoal text-gray-500 text-[10px] font-black uppercase tracking-[0.3em]">
                <th className="px-10 py-6">Identity</th>
                <th className="px-10 py-6">Master Service</th>
                <th className="px-10 py-6">Protocols</th>
                <th className="px-10 py-6">Investment</th>
                <th className="px-10 py-6">Status</th>
                <th className="px-10 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {shopBookings.map(booking => {
                const customer = users.find(u => u.id === booking.customerId);
                const service = shop?.services.find(s => s.id === booking.serviceId);
                
                return (
                  <tr key={booking.id} className="hover:bg-white/2 transition-colors group">
                    <td className="px-10 py-8">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center text-black font-black text-xs shadow-lg shadow-gold/10">{customer?.name[0]}</div>
                        <span className="font-bold text-white group-hover:text-gold transition-colors">{customer?.name}</span>
                      </div>
                    </td>
                    <td className="px-10 py-8 font-serif italic text-gray-300 text-lg">{service?.name}</td>
                    <td className="px-10 py-8">
                      <div className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">{booking.date}</div>
                      <div className="text-white font-black uppercase tracking-widest text-xs mt-1">@ {booking.time}</div>
                    </td>
                    <td className="px-10 py-8 font-serif italic text-gold text-2xl">${booking.totalPrice}</td>
                    <td className="px-10 py-8">
                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border shadow-sm ${
                        booking.status === 'accepted' ? 'border-green-500/30 text-green-500 bg-green-500/5' :
                        booking.status === 'pending' ? 'border-gold/30 text-gold bg-gold/5' :
                        booking.status === 'completed' ? 'border-gray-500/30 text-gray-400 bg-white/5' :
                        'border-red-500/30 text-red-500 bg-red-500/5'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-10 py-8 text-right">
                      <div className="flex justify-end space-x-3">
                        {booking.status === 'pending' && (
                          <>
                            <button 
                              onClick={() => updateBookingStatus(booking.id, 'accepted')}
                              className="p-3 bg-green-500/10 text-green-500 border border-green-500/20 rounded-xl hover:bg-green-500 hover:text-white transition-all"
                            >
                              <CheckCircle2 size={18} />
                            </button>
                            <button 
                              onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                              className="p-3 bg-red-500/10 text-red-500 border border-red-500/20 rounded-xl hover:bg-red-500 hover:text-white transition-all"
                            >
                              <XCircle size={18} />
                            </button>
                          </>
                        )}
                        {booking.status === 'accepted' && (
                          <button 
                            onClick={() => updateBookingStatus(booking.id, 'completed')}
                            className="px-6 py-2 gold-gradient text-black text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-gold/10 hover:scale-105 transition-transform"
                          >
                            Finalize
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
