
import { User, Shop, Booking, Service } from './types';

export const MOCK_SERVICES: Service[] = [
  { id: 's1', category: 'hair', name: 'Executive Scissor Cut', price: 65, duration: 45, description: 'Precision styling tailored to your head shape.' },
  { id: 's2', category: 'beard', name: 'The Royal Shave', price: 45, duration: 30, description: 'Traditional hot towel shave with straight razor.' },
  { id: 's3', category: 'hair', name: 'Signature Skin Fade', price: 55, duration: 60, description: 'Ultra-clean transition with detailed tapering.' },
  { id: 's4', category: 'spa', name: 'Gentleman\'s Facial', price: 80, duration: 45, description: 'Revitalizing treatment for the modern man.' },
  { id: 's5', category: 'premium', name: 'The Vault Signature Experience', price: 150, duration: 120, description: 'Full service: Cut, Shave, Facial, and Complimentary Beverage.' },
];

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alexander Vault', email: 'admin@vaultcut.com', role: 'admin', status: 'active', createdAt: '2023-01-01' },
  { id: 'u2', name: 'Julian Pierce', email: 'julian@client.com', role: 'customer', status: 'active', createdAt: '2023-10-10', favorites: ['sh1'] },
  { id: 'u3', name: 'Master Barber Vic', email: 'vic@barber.com', role: 'barber', status: 'active', createdAt: '2023-06-15' },
];

export const MOCK_SHOPS: Shop[] = [
  {
    id: 'sh1',
    ownerId: 'u3',
    name: "The Regency Parlor",
    address: '88 Madison Ave, New York, NY',
    image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    reviewsCount: 342,
    services: MOCK_SERVICES,
    openingTime: '09:00',
    closingTime: '21:00',
    status: 'approved',
    lat: 40.7441,
    lng: -73.9845,
    gallery: [
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1621605815841-205167b07541?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'sh2',
    ownerId: 'u4',
    name: 'Sovereign Barber Co.',
    address: '12 Bond St, NoHo, New York',
    image: 'https://images.unsplash.com/photo-1599351431247-f5091e38e1b6?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    reviewsCount: 156,
    services: MOCK_SERVICES.slice(0, 3),
    openingTime: '10:00',
    closingTime: '20:00',
    status: 'approved',
    lat: 40.7262,
    lng: -73.9926,
    gallery: []
  },
  {
    id: 'sh3',
    ownerId: 'u5',
    name: 'Crown & Blade',
    address: '71 Fifth Ave, Flatiron, New York',
    image: 'https://images.unsplash.com/photo-1512690196236-40742d4f2486?auto=format&fit=crop&q=80&w=800',
    rating: 5.0,
    reviewsCount: 89,
    services: MOCK_SERVICES.slice(3, 5),
    openingTime: '08:00',
    closingTime: '19:00',
    status: 'pending',
    lat: 40.7376,
    lng: -73.9918,
    gallery: []
  }
];

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    customerId: 'u2',
    shopId: 'sh1',
    serviceId: 's1',
    date: '2024-03-25',
    time: '14:30',
    status: 'completed',
    totalPrice: 65,
    createdAt: '2024-03-20T10:00:00Z',
  },
  {
    id: 'b2',
    customerId: 'u2',
    shopId: 'sh1',
    serviceId: 's5',
    date: '2024-06-15',
    time: '11:00',
    status: 'accepted',
    totalPrice: 150,
    createdAt: '2024-06-10T15:00:00Z',
  }
];
