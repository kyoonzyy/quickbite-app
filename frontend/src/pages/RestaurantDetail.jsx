import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { Star, MapPin, Plus, ArrowLeft } from 'lucide-react';

export const RestaurantDetail = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const { addToCart } = useContext(CartContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:8000/api/restaurants/${id}`)
      .then(res => {
        setRestaurant(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load restaurant:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="container" style={{ padding: '100px 20px', textAlign: 'center' }}>Loading...</div>;
  if (!restaurant) return <div className="container" style={{ padding: '100px 20px', textAlign: 'center' }}>Restaurant not found.</div>;

  return (
    <div>
      <div style={{
        height: '40vh',
        background: `linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.1)), url("${restaurant.image_url}")`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        display: 'flex', alignItems: 'flex-end', color: 'white', padding: '40px 10%'
      }}>
        <div style={{ maxWidth: '800px', width: '100%' }}>
          <Link to="/" style={{ color: 'white', display: 'inline-flex', alignItems: 'center', gap: '5px', textDecoration: 'none', marginBottom: '20px', fontSize: '0.9rem', opacity: 0.8 }}>
             <ArrowLeft size={16} /> Back to restaurants
          </Link>
          <motion.h1 initial={{y: 20, opacity: 0}} animate={{y: 0, opacity: 1}} style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '20px' }}>
            <img src={restaurant.logo_url} alt={`${restaurant.name} logo`} style={{ width: '80px', height: '80px', objectFit: 'contain', background: 'white', padding: '10px', borderRadius: '50%', boxShadow: '0 4px 15px rgba(0,0,0,0.3)' }} onError={(e)=>{ e.target.style.display='none'; }} />
            {restaurant.name}
          </motion.h1>
          <motion.div initial={{y: 10, opacity: 0}} animate={{y: 0, opacity: 1}} transition={{delay: 0.1}} style={{ display: 'flex', gap: '20px', fontSize: '1.1rem', opacity: 0.9 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Star size={18} fill="#f1c40f" color="#f1c40f" /> {restaurant.rating} Rating</span>
            <span>•</span>
            <span>{restaurant.cuisine}</span>
          </motion.div>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 20px' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '30px', borderLeft: '6px solid var(--primary)', paddingLeft: '15px' }}>
          Menu Items
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          {restaurant.menu_items?.map((item, i) => (
            <motion.div 
              key={item.id}
              className="food-card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              style={{ display: 'flex', flexDirection: 'column' }}
            >
              <img src={item.image_url?.startsWith('http') ? item.image_url : `http://localhost:8000/static/${item.image_url}`} alt={item.name} style={{ height: '220px', objectFit: 'cover' }} onError={(e)=>{ e.target.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80'; }} />
              <div className="food-info" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>{item.name}</h3>
                <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '15px', flexGrow: 1 }}>{item.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--primary)' }}>₹{(item.price || 0).toFixed(2)}</span>
                  <button onClick={() => addToCart(item)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '8px 15px', fontSize: '0.9rem' }}>
                    <Plus size={16} /> Add
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
