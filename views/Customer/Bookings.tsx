
import React from 'react';
import { useApp } from '../../context/AppContext';
import { Calendar, Clock, MapPin, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

export const CustomerBookings: React.FC = () => {
  const { bookings, shops, currentUser, updateBookingStatus } = useApp();
  
  const myBookings = bookings
    .filter(b => b.customerId === currentUser?.id)
    .sort((a, b) => new Date(b.date + ' ' + b.time).getTime() - new Date(a.date + ' ' + a.time).getTime());

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'accepted': return <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center"><CheckCircle2 size={12} className="mr-1" /> Confirmed</span>;
      case 'pending': return <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold flex items-center"><AlertCircle size={12} className="mr-1" /> Pending</span>;
      case 'cancelled': return <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold flex items-center"><XCircle size={12} className="mr-1" /> Cancelled</span>;
      case 'completed': return <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-bold flex items-center"><CheckCircle2 size={12} className="mr-1" /> Completed</span>;
      default: return null;
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-black">My Bookings</h1>
        <p className="text-gray-500 font-medium">Manage your haircut appointments</p>
      </div>

      <div className="grid gap-6">
        {myBookings.map(booking => {
          const shop = shops.find(s => s.id === booking.shopId);
          const service = shop?.services.find(s => s.id === booking.serviceId);
          
          return (
            <div key={booking.id} className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center">
              <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0">
                <img src={shop?.image} alt="" className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-grow space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">{shop?.name}</h3>
                  {getStatusBadge(booking.status)}
                </div>
                <p className="font-semibold text-gray-700">{service?.name}</p>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500 pt-1">
                  <div className="flex items-center"><Calendar size={14} className="mr-1" /> {booking.date}</div>
                  <div className="flex items-center"><Clock size={14} className="mr-1" /> {booking.time}</div>
                  <div className="flex items-center font-bold text-black">${booking.totalPrice}</div>
                </div>
              </div>

              {booking.status === 'pending' && (
                <button 
                  onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                  className="px-4 py-2 text-red-600 hover:bg-red-50 font-bold rounded-xl transition-colors w-full md:w-auto text-sm"
                >
                  Cancel
                </button>
              )}
            </div>
          );
        })}

        {myBookings.length === 0 && (
          <div className="text-center py-20 bg-white rounded-[32px] border-2 border-dashed border-gray-200">
            <Calendar size={48} className="mx-auto text-gray-200 mb-4" />
            <p className="text-gray-500 font-bold">You haven't booked any haircuts yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};
