import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Shield, LogOut, ShoppingBag, Package } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

export const UserDetails = () => {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="container" style={{ padding: '100px 20px', textAlign: 'center', minHeight: '80vh' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ fontSize: '4rem', marginBottom: '20px' }}>👤</div>
          <h2 style={{ fontSize: '2rem', marginBottom: '12px', color: '#2d3436' }}>You're not signed in</h2>
          <p style={{ color: '#888', marginBottom: '30px' }}>Please sign in to view your profile.</p>
          <button className="btn-primary" onClick={() => navigate('/login')} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            Sign In
          </button>
        </motion.div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const initials = user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const cartTotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <div className="container" style={{ padding: '60px 20px', minHeight: '80vh', maxWidth: '900px' }}>
      <motion.h2
        initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
        style={{ fontSize: '2.5rem', marginBottom: '40px', borderLeft: '6px solid var(--primary)', paddingLeft: '15px' }}
      >
        My Profile
      </motion.h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
        {/* User Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          style={{ background: 'white', borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.06)', overflow: 'hidden' }}
        >
          {/* Header banner */}
          <div style={{ background: 'linear-gradient(135deg, #ff4757, #ff6b35)', padding: '30px', textAlign: 'center' }}>
            <div style={{
              width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(255,255,255,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 15px',
              fontSize: '1.8rem', fontWeight: 800, color: 'white', border: '3px solid rgba(255,255,255,0.5)'
            }}>
              {initials}
            </div>
            <h3 style={{ color: 'white', fontSize: '1.4rem', fontWeight: 700, marginBottom: '4px' }}>{user.name}</h3>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem' }}>QuickBite Member</p>
          </div>

          {/* Details */}
          <div style={{ padding: '25px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 0', borderBottom: '1px solid #f8f9fa' }}>
              <div style={{ background: '#fff5f5', padding: '8px', borderRadius: '10px' }}>
                <User size={18} color="#ff4757" />
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: '#aaa', marginBottom: '2px' }}>Full Name</p>
                <p style={{ fontWeight: 600, color: '#2d3436' }}>{user.name}</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 0', borderBottom: '1px solid #f8f9fa' }}>
              <div style={{ background: '#fff5f5', padding: '8px', borderRadius: '10px' }}>
                <Mail size={18} color="#ff4757" />
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: '#aaa', marginBottom: '2px' }}>Email Address</p>
                <p style={{ fontWeight: 600, color: '#2d3436' }}>{user.email}</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 0' }}>
              <div style={{ background: '#f0fff4', padding: '8px', borderRadius: '10px' }}>
                <Shield size={18} color="#2ed573" />
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: '#aaa', marginBottom: '2px' }}>Account Status</p>
                <p style={{ fontWeight: 600, color: '#2ed573' }}>Active ✓</p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={handleLogout}
              style={{
                width: '100%', padding: '13px', marginTop: '20px', borderRadius: '12px',
                border: '2px solid #fee2e2', background: 'transparent', color: '#ff4757',
                fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                transition: 'background 0.2s'
              }}
              onMouseOver={e => e.currentTarget.style.background = '#fff5f5'}
              onMouseOut={e => e.currentTarget.style.background = 'transparent'}
            >
              <LogOut size={18} /> Sign Out
            </motion.button>
          </div>
        </motion.div>

        {/* Cart Summary + Quick Stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Active Cart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            style={{ background: 'white', borderRadius: '20px', padding: '25px', boxShadow: '0 10px 40px rgba(0,0,0,0.06)' }}
          >
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px', fontSize: '1.1rem' }}>
              <ShoppingBag size={20} color="#ff4757" /> Active Cart
            </h3>
            {cart.length === 0 ? (
              <p style={{ color: '#aaa', fontSize: '0.9rem' }}>Your cart is empty.</p>
            ) : (
              <>
                {cart.slice(0, 3).map(item => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #f8f9fa' }}>
                    <span style={{ color: '#2d3436', fontSize: '0.9rem' }}>{item.name} ×{item.quantity}</span>
                    <span style={{ color: '#ff4757', fontWeight: 600, fontSize: '0.9rem' }}>₹{(item.price * item.quantity).toFixed(0)}</span>
                  </div>
                ))}
                {cart.length > 3 && <p style={{ color: '#aaa', fontSize: '0.8rem', marginTop: '8px' }}>+{cart.length - 3} more items</p>}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px', paddingTop: '12px', borderTop: '2px solid #f8f9fa' }}>
                  <span style={{ fontWeight: 700 }}>Total</span>
                  <span style={{ fontWeight: 800, color: '#ff4757', fontSize: '1.1rem' }}>₹{cartTotal.toFixed(0)}</span>
                </div>
                <button className="btn-primary" onClick={() => navigate('/cart')} style={{ width: '100%', marginTop: '15px' }}>
                  Go to Cart
                </button>
              </>
            )}
          </motion.div>

          {/* Quick stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            style={{ background: 'linear-gradient(135deg, #1a1a2e, #16213e)', borderRadius: '20px', padding: '25px', boxShadow: '0 10px 40px rgba(0,0,0,0.15)' }}
          >
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px', fontSize: '1rem', color: 'rgba(255,255,255,0.7)' }}>
              <Package size={18} color="#ff4757" /> Quick Stats
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              {[
                { label: 'Cart Items', value: cart.reduce((s, i) => s + i.quantity, 0) },
                { label: 'Cart Value', value: `₹${cartTotal.toFixed(0)}` },
                { label: 'Member ID', value: `#QB${String(user.id).padStart(4, '0')}` },
                { label: 'Status', value: 'Active' },
              ].map(stat => (
                <div key={stat.label} style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '12px', padding: '14px' }}>
                  <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', marginBottom: '4px' }}>{stat.label}</p>
                  <p style={{ color: 'white', fontWeight: 700, fontSize: '1.1rem' }}>{stat.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
