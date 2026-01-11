
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Scissors, Mail, Lock, User as UserIcon, ArrowRight, Sparkles } from 'lucide-react';
import { UserRole } from '../types';

// Fix: Removed typo 'ModeModeMode' that caused a syntax error in the component definition.
export const Auth: React.FC<{ mode: 'login' | 'signup' }> = ({ mode }) => {
  const { login, signup } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialRole = (searchParams.get('role') as UserRole) || 'customer';

  const [role, setRole] = useState<UserRole>(initialRole);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      login(email, role);
    } else {
      signup({ name, email, role });
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6 bg-[url('https://images.unsplash.com/photo-1599351431247-f5091e38e1b6?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center">
      <div className="absolute inset-0 bg-charcoal/90 backdrop-blur-sm"></div>
      
      <div className="relative z-10 w-full max-w-xl">
        <div className="glass p-10 md:p-16 rounded-[48px] shadow-2xl border-white/10 space-y-12">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center justify-center w-20 h-20 gold-gradient rounded-3xl shadow-xl shadow-gold/20 mb-4 transform -rotate-12 transition-transform hover:rotate-0">
              <Scissors size={38} className="text-black" />
            </div>
            <h1 className="text-4xl md:text-5xl font-serif italic tracking-tight">
              {mode === 'login' ? 'WELCOME BACK' : 'JOIN THE VAULT'}
            </h1>
            <p className="text-gray-500 uppercase tracking-[0.3em] font-black text-[10px]">Authentic Elite Grooming Network</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex p-2 bg-white/5 rounded-2xl border border-white/5">
              {(['customer', 'barber', 'admin'] as UserRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`flex-1 py-3 text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all ${
                    role === r ? 'bg-gold text-black shadow-lg shadow-gold/10' : 'text-gray-500 hover:text-white'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {mode === 'signup' && (
                <div className="relative group">
                  <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-gold opacity-50 group-focus-within:opacity-100 transition-opacity" size={20} />
                  <input
                    type="text"
                    placeholder="Full Name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-14 pr-6 py-5 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-gold/30 focus:border-gold outline-none transition-all placeholder:text-gray-600 font-bold"
                  />
                </div>
              )}
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gold opacity-50 group-focus-within:opacity-100 transition-opacity" size={20} />
                <input
                  type="email"
                  placeholder="Email Protocol"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-gold/30 focus:border-gold outline-none transition-all placeholder:text-gray-600 font-bold"
                />
              </div>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-gold opacity-50 group-focus-within:opacity-100 transition-opacity" size={20} />
                <input
                  type="password"
                  placeholder="Secret Phrase"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-gold/30 focus:border-gold outline-none transition-all placeholder:text-gray-600 font-bold"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-6 bg-gold text-black font-black uppercase tracking-[0.3em] rounded-2xl shadow-xl shadow-gold/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-4"
            >
              <span>{mode === 'login' ? 'ACCESS VAULT' : 'ESTABLISH IDENTITY'}</span>
              <ArrowRight size={20} />
            </button>
          </form>

          <div className="text-center pt-8 border-t border-white/5">
            {mode === 'login' ? (
              <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">
                Unauthorized? <Link to="/signup" className="text-gold hover:underline">Register Identity</Link>
              </p>
            ) : (
              <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">
                Established? <Link to="/login" className="text-gold hover:underline">Access Records</Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
