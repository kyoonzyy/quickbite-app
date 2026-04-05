import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Menu } from './pages/Menu';
import { Cart } from './pages/Cart';
import { Payment } from './pages/Payment';
import { LiveTracking } from './pages/LiveTracking';
import { UserDetails } from './pages/UserDetails';
import { RestaurantDetail } from './pages/RestaurantDetail';
import { Login } from './pages/Login';

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/live" element={<LiveTracking />} />
            <Route path="/profile" element={<UserDetails />} />
            <Route path="/restaurant/:id" element={<RestaurantDetail />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}
