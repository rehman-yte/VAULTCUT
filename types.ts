
export type UserRole = 'customer' | 'barber' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  status: 'active' | 'suspended';
  createdAt: string;
  favorites?: string[]; // Shop IDs
}

export type ServiceCategory = 'hair' | 'beard' | 'spa' | 'color' | 'face' | 'premium';

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: number; // in minutes
  category: ServiceCategory;
  description?: string;
}

export interface Shop {
  id: string;
  ownerId: string;
  name: string;
  address: string;
  image: string;
  rating: number;
  reviewsCount: number;
  services: Service[];
  openingTime: string; // "09:00"
  closingTime: string; // "20:00"
  status: 'pending' | 'approved' | 'rejected';
  lat: number;
  lng: number;
  gallery: string[];
}

export type BookingStatus = 'pending' | 'accepted' | 'completed' | 'cancelled';

export interface Booking {
  id: string;
  customerId: string;
  shopId: string;
  serviceId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  status: BookingStatus;
  totalPrice: number;
  createdAt: string;
}

export interface AppState {
  currentUser: User | null;
  users: User[];
  shops: Shop[];
  bookings: Booking[];
}
