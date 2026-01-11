
import React from 'react';
import { useApp } from '../context/AppContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Scissors, 
  LayoutDashboard, 
  Calendar, 
  User as UserIcon, 
  LogOut, 
  Search, 
  Users, 
  Store,
  DollarSign,
  Heart,
  Bell
} from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path;

  const NavItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => (
    <Link 
      to={to} 
      className={`flex items-center space-x-3 px-5 py-3 rounded-2xl transition-all duration-300 ${
        isActive(to) 
          ? 'bg-gold/10 text-gold-light border border-gold/20 shadow-[0_0_20px_rgba(212,175,55,0.1)]' 
          : 'text-gray-400 hover:text-white hover:bg-white/5'
      }`}
    >
      <Icon size={18} />
      <span className="font-semibold text-sm tracking-wide">{label}</span>
    </Link>
  );

  return (
    <div className="min-h-screen flex flex-col bg-charcoal selection:bg-gold selection:text-black">
      <header className="glass sticky top-0 z-[100] border-b border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 gold-gradient rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-lg shadow-gold/20">
                <Scissors className="text-black" size={22} strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-black tracking-[0.15em] font-serif italic text-gold-gradient">VAULTCUT</span>
            </Link>

            <div className="hidden lg:flex items-center space-x-2">
              {currentUser?.role === 'customer' && (
                <>
                  <NavItem to="/customer" icon={Search} label="DISCOVER" />
                  <NavItem to="/customer/bookings" icon={Calendar} label="APPOINTMENTS" />
                  <NavItem to="/customer/favorites" icon={Heart} label="FAVORITES" />
                </>
              )}
              {currentUser?.role === 'barber' && (
                <>
                  <NavItem to="/barber" icon={LayoutDashboard} label="DASHBOARD" />
                  <NavItem to="/barber/schedule" icon={Calendar} label="SCHEDULE" />
                  <NavItem to="/barber/earnings" icon={DollarSign} label="REVENUE" />
                </>
              )}
              {currentUser?.role === 'admin' && (
                <>
                  <NavItem to="/admin" icon={LayoutDashboard} label="CONTROL" />
                  <NavItem to="/admin/shops" icon={Store} label="VENDORS" />
                  <NavItem to="/admin/users" icon={Users} label="DATABASE" />
                </>
              )}
            </div>

            <div className="flex items-center space-x-6">
              {currentUser ? (
                <div className="flex items-center space-x-4">
                  <button className="p-2.5 text-gray-400 hover:text-white glass rounded-xl transition-colors relative">
                    <Bell size={18} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-gold rounded-full border border-charcoal"></span>
                  </button>
                  <div className="h-8 w-[1px] bg-white/10 mx-2 hidden sm:block"></div>
                  <div className="flex items-center space-x-4 group cursor-pointer" onClick={() => navigate('/profile')}>
                    <div className="hidden sm:flex flex-col items-end">
                      <span className="text-sm font-bold text-white group-hover:text-gold transition-colors">{currentUser.name}</span>
                      <span className="text-[10px] uppercase tracking-widest text-gold opacity-70">{currentUser.role}</span>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-700 to-gray-900 border border-white/10 flex items-center justify-center overflow-hidden">
                       <UserIcon size={18} className="text-gray-400" />
                    </div>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="p-2.5 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                    title="Logout"
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link to="/login" className="px-6 py-2.5 text-sm font-bold text-gray-400 hover:text-white transition-colors">LOGIN</Link>
                  <Link to="/signup" className="px-6 py-2.5 text-sm font-bold text-black gold-gradient rounded-xl shadow-lg shadow-gold/20 hover:scale-105 transition-transform">REGISTER</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-serif italic text-gold opacity-50">VAULTCUT</span>
            <span className="text-xs text-gray-600 uppercase tracking-widest">© 2024 ELITE GROOMING NETWORK</span>
          </div>
          <div className="flex space-x-8">
            <Link to="/about" className="text-xs text-gray-500 hover:text-white uppercase tracking-widest font-bold transition-colors">About</Link>
            <Link to="/privacy" className="text-xs text-gray-500 hover:text-white uppercase tracking-widest font-bold transition-colors">Privacy</Link>
            <Link to="/terms" className="text-xs text-gray-500 hover:text-white uppercase tracking-widest font-bold transition-colors">Terms</Link>
            <Link to="/contact" className="text-xs text-gray-500 hover:text-white uppercase tracking-widest font-bold transition-colors">Contact</Link>
          </div>
        </div>
      </footer>

      {/* Mobile Navigation Bar */}
      {currentUser && (
        <nav className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm glass rounded-[24px] px-6 py-3 flex justify-between items-center z-[100] shadow-2xl border-white/10">
          {currentUser.role === 'customer' && (
            <>
              <Link to="/customer" className={isActive('/customer') ? 'text-gold' : 'text-gray-500'}><Search size={22} /></Link>
              <Link to="/customer/bookings" className={isActive('/customer/bookings') ? 'text-gold' : 'text-gray-500'}><Calendar size={22} /></Link>
              <Link to="/customer/favorites" className={isActive('/customer/favorites') ? 'text-gold' : 'text-gray-500'}><Heart size={22} /></Link>
              <Link to="/profile" className={isActive('/profile') ? 'text-gold' : 'text-gray-500'}><UserIcon size={22} /></Link>
            </>
          )}
          {currentUser.role === 'barber' && (
            <>
              <Link to="/barber" className={isActive('/barber') ? 'text-gold' : 'text-gray-500'}><LayoutDashboard size={22} /></Link>
              <Link to="/barber/schedule" className={isActive('/barber/schedule') ? 'text-gold' : 'text-gray-500'}><Calendar size={22} /></Link>
              <Link to="/barber/earnings" className={isActive('/barber/earnings') ? 'text-gold' : 'text-gray-500'}><DollarSign size={22} /></Link>
            </>
          )}
          {currentUser.role === 'admin' && (
            <>
              <Link to="/admin" className={isActive('/admin') ? 'text-gold' : 'text-gray-500'}><LayoutDashboard size={22} /></Link>
              <Link to="/admin/shops" className={isActive('/admin/shops') ? 'text-gold' : 'text-gray-500'}><Store size={22} /></Link>
              <Link to="/admin/users" className={isActive('/admin/users') ? 'text-gold' : 'text-gray-500'}><Users size={22} /></Link>
            </>
          )}
        </nav>
      )}
    </div>
  );
};
