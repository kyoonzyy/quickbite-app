import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CartContext } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useContext(CartContext);
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax + (subtotal > 0 ? 40 : 0);

  if (cart.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 20px', minHeight: '80vh' }}>
        <h2 style={{ fontSize: '2.5rem', color: '#ccc' }}>Your Cart is Empty</h2>
        <button className="btn-primary" style={{ marginTop: '20px' }} onClick={() => navigate('/menu')}>
          Start Ordering
        </button>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '60px 20px', minHeight: '80vh' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '40px', borderLeft: '6px solid var(--primary)', paddingLeft: '15px' }}>
        Review Your Order
      </h2>

      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        <div style={{ flex: '2', minWidth: '300px' }}>
          {cart.map(item => (
            <motion.div 
              key={item.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="food-card"
              style={{ display: 'flex', padding: '15px', marginBottom: '20px', alignItems: 'center', gap: '20px' }}
            >
              <img src={item.image_url?.startsWith('http') ? item.image_url : `http://localhost:8000/static/${item.image_url}`} alt={item.name} style={{ width: '80px', height: '80px', borderRadius: '10px' }} />
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>{item.name}</h4>
                <p style={{ color: 'var(--primary)', fontWeight: 800 }}>₹{item.price.toFixed(2)}</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', background: '#f8f9fa', padding: '5px 10px', borderRadius: '50px' }}>
                <button onClick={() => updateQuantity(item.id, -1)} style={{ border: 'none', background: 'none', cursor: 'pointer', display: 'flex' }}><Minus size={16}/></button>
                <span style={{ fontWeight: 600 }}>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)} style={{ border: 'none', background: 'none', cursor: 'pointer', display: 'flex' }}><Plus size={16}/></button>
              </div>
              <button onClick={() => removeFromCart(item.id)} style={{ border: 'none', background: '#fee2e2', color: '#ef4444', padding: '10px', borderRadius: '50%', cursor: 'pointer', display: 'flex' }}>
                <Trash2 size={18} />
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ flex: '1', minWidth: '300px', background: 'var(--text-dark)', color: 'white', padding: '30px', borderRadius: '16px', height: 'fit-content' }}
        >
          <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Order Summary</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', opacity: 0.8 }}>
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', opacity: 0.8 }}>
            <span>Tax (5%)</span>
            <span>₹{tax.toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', opacity: 0.8 }}>
            <span>Delivery Fee</span>
            <span>₹40.00</span>
          </div>
          <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '20px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px', fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
          
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/payment')}
            className="btn-primary" 
            style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', fontSize: '1.1rem', padding: '15px' }}
          >
            Proceed to Payment <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};
