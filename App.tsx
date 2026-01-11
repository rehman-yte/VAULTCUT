
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Layout } from './components/Layout';
import { Landing } from './views/Landing';
import { Auth } from './views/Auth';
import { Explore } from './views/Customer/Explore';
import { ShopDetail } from './views/Customer/ShopDetail';
import { CustomerBookings } from './views/Customer/Bookings';
import { BarberDashboard } from './views/Barber/Dashboard';
import { AdminDashboard } from './views/Admin/Dashboard';

const ProtectedRoute = ({ children, roles }: { children: React.ReactNode, roles?: string[] }) => {
  const { currentUser } = useApp();
  
  if (!currentUser) return <Navigate to="/login" />;
  if (roles && !roles.includes(currentUser.role)) return <Navigate to="/" />;
  
  return <>{children}</>;
};

const Router = () => {
  const { currentUser } = useApp();

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={
            !currentUser ? <Landing /> : 
            currentUser.role === 'customer' ? <Navigate to="/customer" /> :
            currentUser.role === 'barber' ? <Navigate to="/barber" /> :
            <Navigate to="/admin" />
          } />
          
          <Route path="/login" element={!currentUser ? <Auth mode="login" /> : <Navigate to="/" />} />
          <Route path="/signup" element={!currentUser ? <Auth mode="signup" /> : <Navigate to="/" />} />

          {/* Customer Routes */}
          <Route path="/customer" element={<ProtectedRoute roles={['customer']}><Explore /></ProtectedRoute>} />
          <Route path="/customer/shop/:id" element={<ProtectedRoute roles={['customer']}><ShopDetail /></ProtectedRoute>} />
          <Route path="/customer/bookings" element={<ProtectedRoute roles={['customer']}><CustomerBookings /></ProtectedRoute>} />

          {/* Barber Routes */}
          <Route path="/barber" element={<ProtectedRoute roles={['barber']}><BarberDashboard /></ProtectedRoute>} />
          <Route path="/barber/schedule" element={<ProtectedRoute roles={['barber']}><BarberDashboard /></ProtectedRoute>} />
          <Route path="/barber/earnings" element={<ProtectedRoute roles={['barber']}><BarberDashboard /></ProtectedRoute>} />

          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/shops" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

const App = () => (
  <AppProvider>
    <Router />
  </AppProvider>
);

export default App;
