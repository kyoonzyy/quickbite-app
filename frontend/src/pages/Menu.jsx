import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { CartContext } from '../context/CartContext';
import { ShoppingBag, Store } from 'lucide-react';

export const Menu = () => {
  const [foods, setFoods] = useState([]);
  const [filter, setFilter] = useState('All');
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    axios.get('http://localhost:8000/api/menu-items')
      .then(res => setFoods(res.data))
      .catch(err => console.error(err));
  }, []);

  const categories = ['All', 'Burgers', 'Pizza', 'Chicken', 'Sandwiches', 'Mexican', 'Indian', 'Snacks', 'Sides', 'Beverages', 'Desserts', 'Sweets', 'Bakery'];

  const filteredFoods = filter === 'All' 
    ? foods 
    : foods.filter(f => f.category === filter);

  return (
    <div className="container" style={{ padding: '60px 20px', minHeight: '80vh' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '20px', borderLeft: '6px solid var(--primary)', paddingLeft: '15px' }}>
        Our Full Menu
      </h2>
      
      {/* Filters */}
      <div style={{ display: 'flex', gap: '15px', marginBottom: '40px', flexWrap: 'wrap' }}>
        {categories.map(cat => (
          <button 
            key={cat} 
            onClick={() => setFilter(cat)}
            style={{
              padding: '10px 25px', borderRadius: '50px', fontWeight: 600, border: 'none',
              background: filter === cat ? 'var(--primary)' : 'white',
              color: filter === cat ? 'white' : 'var(--text-dark)',
              cursor: 'pointer', boxShadow: 'var(--shadow-sm)',
              transition: 'background 0.3s, transform 0.2s'
            }}
            onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div layout style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
        <AnimatePresence>
          {filteredFoods.map(item => (
            <motion.div 
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="food-card"
            >
              <img src={item.image_url?.startsWith('http') ? item.image_url : `http://localhost:8000/static/${item.image_url}`} alt={item.name} onError={(e)=>{ e.target.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80'; }} />
              <div className="food-info" style={{ display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '5px' }}>{item.name}</h3>
                <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Store size={14} /> {item.restaurant_name}
                </p>
                <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '15px', flexGrow: 1 }}>{item.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary)' }}>₹{item.price.toFixed(2)}</span>
                  <motion.button 
                    whileTap={{ scale: 0.9 }}
                    onClick={() => addToCart(item)}
                    style={{
                      background: 'var(--primary)', color: 'white', border: 'none',
                      width: '40px', height: '40px', borderRadius: '50%',
                      display: 'flex', justifyContent: 'center', alignItems: 'center',
                      cursor: 'pointer', boxShadow: 'var(--shadow-sm)'
                    }}
                  >
                    <ShoppingBag size={18} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
