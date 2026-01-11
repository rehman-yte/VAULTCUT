
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Shop, Booking, AppState, UserRole, BookingStatus, Service } from '../types';
import { MOCK_USERS, MOCK_SHOPS, MOCK_BOOKINGS } from '../constants';

interface AppContextType extends AppState {
  login: (email: string, role: UserRole) => void;
  logout: () => void;
  signup: (userData: Partial<User>) => void;
  registerShop: (shopData: Partial<Shop>) => void;
  bookAppointment: (bookingData: Omit<Booking, 'id' | 'status' | 'createdAt'>) => void;
  updateBookingStatus: (id: string, status: BookingStatus) => void;
  updateShopStatus: (id: string, status: Shop['status']) => void;
  updateUserStatus: (id: string, status: User['status']) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('cutq_users');
    return saved ? JSON.parse(saved) : MOCK_USERS;
  });

  const [shops, setShops] = useState<Shop[]>(() => {
    const saved = localStorage.getItem('cutq_shops');
    return saved ? JSON.parse(saved) : MOCK_SHOPS;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('cutq_bookings');
    return saved ? JSON.parse(saved) : MOCK_BOOKINGS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('cutq_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('cutq_users', JSON.stringify(users));
    localStorage.setItem('cutq_shops', JSON.stringify(shops));
    localStorage.setItem('cutq_bookings', JSON.stringify(bookings));
    localStorage.setItem('cutq_current_user', JSON.stringify(currentUser));
  }, [users, shops, bookings, currentUser]);

  const login = (email: string, role: UserRole) => {
    const user = users.find(u => u.email === email && u.role === role);
    if (user) {
      if (user.status === 'suspended') {
        alert("Account suspended. Please contact admin.");
        return;
      }
      setCurrentUser(user);
    } else {
      alert("Invalid credentials for this role.");
    }
  };

  const logout = () => setCurrentUser(null);

  const signup = (userData: Partial<User>) => {
    const newUser: User = {
      id: `u${Date.now()}`,
      name: userData.name || '',
      email: userData.email || '',
      role: userData.role || 'customer',
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0],
      ...userData
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
  };

  const registerShop = (shopData: Partial<Shop>) => {
    if (!currentUser) return;
    // Fix: Added missing 'gallery' property to the newShop object to satisfy the Shop type definition.
    const newShop: Shop = {
      id: `sh${Date.now()}`,
      ownerId: currentUser.id,
      name: shopData.name || '',
      address: shopData.address || '',
      image: shopData.image || 'https://picsum.photos/seed/shop/800/600',
      rating: 0,
      reviewsCount: 0,
      services: shopData.services || [],
      openingTime: shopData.openingTime || '09:00',
      closingTime: shopData.closingTime || '18:00',
      status: 'pending',
      lat: 40.7128,
      lng: -74.0060,
      gallery: shopData.gallery || [],
    };
    setShops(prev => [...prev, newShop]);
  };

  const bookAppointment = (data: Omit<Booking, 'id' | 'status' | 'createdAt'>) => {
    const newBooking: Booking = {
      id: `b${Date.now()}`,
      ...data,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setBookings(prev => [newBooking, ...prev]);
  };

  const updateBookingStatus = (id: string, status: BookingStatus) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
  };

  const updateShopStatus = (id: string, status: Shop['status']) => {
    setShops(prev => prev.map(s => s.id === id ? { ...s, status } : s));
  };

  const updateUserStatus = (id: string, status: User['status']) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status } : u));
    if (currentUser?.id === id && status === 'suspended') {
      logout();
    }
  };

  return (
    <AppContext.Provider value={{
      currentUser, users, shops, bookings,
      login, logout, signup, registerShop, bookAppointment, updateBookingStatus, updateShopStatus, updateUserStatus
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};
