
import React from 'react';
import { useApp } from '../../context/AppContext';
import { Users, Store, Calendar, Shield, Check, X, TrendingUp, Lock } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { shops, users, bookings, updateShopStatus, updateUserStatus } = useApp();

  const StatCard = ({ label, value, icon: Icon, color }: any) => (
    <div className="glass p-10 rounded-[40px] border-white/5 flex items-center space-x-10 group hover:border-gold/30 transition-all duration-500">
      <div className={`w-20 h-20 rounded-[28px] flex items-center justify-center shadow-2xl ${color}`}>
        <Icon size={32} />
      </div>
      <div className="space-y-2">
        <div className="text-gray-500 text-[10px] font-black uppercase tracking-[0.4em]">{label}</div>
        <div className="text-5xl font-serif italic text-white group-hover:text-gold transition-colors">{value}</div>
      </div>
    </div>
  );

  return (
    <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-12 space-y-20 pb-40">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-3">
          <span className="text-[10px] uppercase tracking-[0.6em] text-gold font-black">System Authority</span>
          <h1 className="text-7xl font-serif italic tracking-tight">THE CONTROL <br />VAULT.</h1>
          <p className="text-gray-500 font-medium tracking-widest uppercase text-xs">Total Network Security: <span className="text-gold">ACTIVE</span></p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="px-6 py-4 glass text-gold text-xs font-black uppercase tracking-widest rounded-2xl flex items-center">
            <Lock size={16} className="mr-3" /> System Logs
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        <StatCard label="Total Identities" value={users.length} icon={Users} color="gold-gradient text-black" />
        <StatCard label="Authentic Lounges" value={shops.filter(s => s.status === 'approved').length} icon={Store} color="bg-white text-black" />
        <StatCard label="Network Cycles" value={bookings.length} icon={Calendar} color="gold-gradient text-black" />
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Pending Approval */}
        <div className="glass rounded-[50px] border-white/5 overflow-hidden">
          <div className="p-10 border-b border-white/5 flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-3xl font-serif italic text-white">AUTHENTICATION QUEUE.</h2>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Pending shop registrations</p>
            </div>
            <Shield className="text-gold opacity-30" />
          </div>
          <div className="divide-y divide-white/5">
            {shops.filter(s => s.status === 'pending').map(shop => (
              <div key={shop.id} className="p-8 flex items-center justify-between hover:bg-white/2 transition-colors">
                <div className="flex items-center space-x-6">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 overflow-hidden border border-white/10">
                    <img src={shop.image} className="w-full h-full object-cover" alt="" />
                  </div>
                  <div className="space-y-1">
                    <div className="font-serif italic text-xl text-white">{shop.name}</div>
                    <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{shop.address}</div>
                  </div>
                </div>
                <div className="flex space-x-3">
                  <button 
                    onClick={() => updateShopStatus(shop.id, 'approved')}
                    className="p-3 bg-green-500/10 text-green-500 border border-green-500/20 rounded-xl hover:bg-green-500 hover:text-white transition-all"
                  >
                    <Check size={20} />
                  </button>
                  <button 
                    onClick={() => updateShopStatus(shop.id, 'rejected')}
                    className="p-3 bg-red-500/10 text-red-500 border border-red-500/20 rounded-xl hover:bg-red-500 hover:text-white transition-all"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
            ))}
            {shops.filter(s => s.status === 'pending').length === 0 && (
              <div className="p-20 text-center text-gray-600 font-serif italic text-2xl">All Request Queues Cleared.</div>
            )}
          </div>
        </div>

        {/* User Database */}
        <div className="glass rounded-[50px] border-white/5 overflow-hidden">
          <div className="p-10 border-b border-white/5 flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-3xl font-serif italic text-white">USER DIRECTORY.</h2>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Network Identity management</p>
            </div>
            <Users className="text-gold opacity-30" />
          </div>
          <div className="divide-y divide-white/5">
            {users.map(user => (
              <div key={user.id} className="p-8 flex items-center justify-between hover:bg-white/2 transition-colors group">
                <div className="space-y-1">
                  <div className="font-serif italic text-xl text-white group-hover:text-gold transition-colors">{user.name}</div>
                  <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{user.email} • {user.role}</div>
                </div>
                {user.role !== 'admin' && (
                  <button 
                    onClick={() => updateUserStatus(user.id, user.status === 'active' ? 'suspended' : 'active')}
                    className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                      user.status === 'active' 
                        ? 'bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500 hover:text-white' 
                        : 'bg-green-500/10 text-green-500 border border-green-500/20 hover:bg-green-500 hover:text-white'
                    }`}
                  >
                    {user.status === 'active' ? 'Suspend' : 'Reinstate'}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
