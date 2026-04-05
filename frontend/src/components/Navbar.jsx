import React, { useContext, useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Utensils, LogIn, Activity, Search, LogOut, User, ChevronDown } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = () => {
  const { cart } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const [query, setQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/menu?search=${encodeURIComponent(query)}`);
  };

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    navigate('/');
  };

  // Get initials for avatar
  const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || '';

  return (
    <nav style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '1rem 5%', background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)', boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
      position: 'sticky', top: 0, zIndex: 1000, gap: '20px'
    }}>
      <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ff4757', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', minWidth: 'fit-content' }}>
        <Utensils /> QuickBite
      </Link>

      <form onSubmit={handleSearch} style={{ flex: 1, maxWidth: '500px', display: 'flex', alignItems: 'center', background: '#f1f2f6', borderRadius: '50px', padding: '5px 15px' }}>
        <Search size={18} color="#888" />
        <input
          type="text"
          placeholder="Search for restaurants, cuisines, or dishes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ border: 'none', background: 'transparent', outline: 'none', padding: '10px', width: '100%', fontSize: '0.95rem' }}
        />
      </form>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', minWidth: 'fit-content' }}>
        <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Home</NavLink>
        <NavLink to="/menu" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Menu</NavLink>
        <NavLink to="/live" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
          <Activity size={18} /> Live
        </NavLink>

        {/* Cart */}
        <NavLink to="/cart" className="nav-link" style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '5px' }}>
          <ShoppingCart size={20} /> Cart
          {cartCount > 0 && (
            <motion.span
              key={cartCount}
              initial={{ scale: 1.5 }}
              animate={{ scale: 1 }}
              style={{ background: '#ff4757', color: 'white', fontSize: '0.75rem', padding: '2px 6px', borderRadius: '50%', marginLeft: '5px' }}
            >
              {cartCount}
            </motion.span>
          )}
        </NavLink>

        {/* User area */}
        {user ? (
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowDropdown(p => !p)}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer',
                background: 'none', border: '2px solid #ff4757', borderRadius: '50px',
                padding: '5px 12px 5px 5px', transition: 'background 0.2s'
              }}
              onMouseOver={e => e.currentTarget.style.background = '#fff5f5'}
              onMouseOut={e => e.currentTarget.style.background = 'none'}
            >
              <div style={{
                width: '30px', height: '30px', borderRadius: '50%', background: '#ff4757',
                color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.7rem', fontWeight: 700
              }}>
                {initials}
              </div>
              <span style={{ fontWeight: 600, fontSize: '0.9rem', color: '#2d3436' }}>
                {user.name.split(' ')[0]}
              </span>
              <ChevronDown size={14} color="#888" />
            </button>

            <AnimatePresence>
              {showDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    position: 'absolute', right: 0, top: 'calc(100% + 8px)',
                    background: 'white', borderRadius: '12px', boxShadow: '0 10px 40px rgba(0,0,0,0.12)',
                    border: '1px solid #f1f2f6', minWidth: '200px', overflow: 'hidden', zIndex: 999
                  }}
                >
                  <div style={{ padding: '15px 18px', borderBottom: '1px solid #f1f2f6' }}>
                    <p style={{ fontWeight: 700, color: '#2d3436', marginBottom: '2px' }}>{user.name}</p>
                    <p style={{ fontSize: '0.8rem', color: '#888' }}>{user.email}</p>
                  </div>
                  <Link
                    to="/profile"
                    onClick={() => setShowDropdown(false)}
                    style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '13px 18px', textDecoration: 'none', color: '#2d3436', transition: 'background 0.15s' }}
                    onMouseOver={e => e.currentTarget.style.background = '#f8f9fa'}
                    onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <User size={16} color="#888" /> My Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '10px', padding: '13px 18px',
                      background: 'none', border: 'none', cursor: 'pointer', width: '100%',
                      color: '#ff4757', fontWeight: 600, fontSize: '0.9rem', transition: 'background 0.15s'
                    }}
                    onMouseOver={e => e.currentTarget.style.background = '#fff5f5'}
                    onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <LogOut size={16} /> Sign Out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <Link to="/login" style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '9px 20px', background: '#ff4757', color: 'white', borderRadius: '50px', textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem', boxShadow: '0 4px 12px rgba(255,71,87,0.3)', transition: 'transform 0.2s' }}
            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <LogIn size={16} /> Sign In
          </Link>
        )}
      </div>
    </nav>
  );
};
