import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Navigation, Star } from 'lucide-react';

export const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [location, setLocation] = useState(null);
  const [loadingLoc, setLoadingLoc] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch restaurants
    axios.get('http://localhost:8000/api/restaurants')
      .then(res => {
        // Assign mock distances natively if location isn't active
        const withDistances = res.data.map(r => ({
          ...r,
          distance: (Math.random() * (8.5 - 1.2) + 1.2).toFixed(1)
        })).sort((a,b) => a.distance - b.distance);
        setRestaurants(withDistances);
      })
      .catch(err => console.error(err));
  }, []);

  const requestLocation = () => {
    setLoadingLoc(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setLoadingLoc(false);
          // Re-sort restaurants to simulate "near you" mathematically resetting
          setRestaurants(prev => [...prev].map(r => ({
            ...r,
            distance: (Math.random() * (4.5 - 0.5) + 0.5).toFixed(1) // Shorter simulated distances upon location grant
          })).sort((a,b) => a.distance - b.distance));
        },
        (error) => {
          console.error(error);
          setLoadingLoc(false);
          alert("Location denied or unavailable.");
        }
      );
    } else {
      setLoadingLoc(false);
      alert("Geolocation is not supported by your browser");
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        height: '60vh',
        background: 'linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.3)), url("https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1500")',
        backgroundSize: 'cover', backgroundPosition: 'center',
        display: 'flex', alignItems: 'center', color: 'white', padding: '0 10%'
      }}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: '600px' }}
        >
          <h1 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '20px', lineHeight: 1.1 }}>
            Your favorite global brands, delivered instantly.
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '30px', opacity: 0.9 }}>
            From McDonald's to Starbucks, order from the fastest local QuickBite network near you.
          </p>

          <div style={{ display: 'flex', gap: '15px' }}>
            <button 
              onClick={requestLocation} 
              className="btn-primary" 
              style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
              disabled={loadingLoc}
            >
              <Navigation size={18} /> {location ? "Location Active" : (loadingLoc ? "Locating..." : "Locate Me For Faster Delivery")}
            </button>
          </div>
        </motion.div>
      </section>

      {/* Real Restaurants Feeds */}
      <section className="container" style={{ padding: '60px 20px 80px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '2.5rem', borderLeft: '6px solid var(--primary)', paddingLeft: '15px' }}>
            {location ? "Famous Chains Near You" : "Top Rated Restaurants"}
          </h2>
          {location && <span style={{ color: 'var(--primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px' }}><MapPin size={18} /> GPS Active</span>}
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
          {restaurants.map((rest, i) => (
            <motion.div 
              key={rest.id}
              onClick={() => navigate(`/restaurant/${rest.id}`)}
              className="food-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              whileHover={{ y: -5, cursor: 'pointer' }}
              style={{ display: 'flex', flexDirection: 'column' }}
            >
              <div style={{ position: 'relative' }}>
                <img src={rest.image_url?.startsWith('http') ? rest.image_url : `http://localhost:8000/static/${rest.image_url}`} alt={rest.name} style={{ width: '100%', height: '200px', objectFit: 'cover', display: 'block' }} onError={(e)=>{ e.target.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80'; }} />
                <div style={{ position: 'absolute', bottom: '-20px', right: '20px', width: '50px', height: '50px', borderRadius: '50%', background: 'white', padding: '5px', boxShadow: '0 5px 15px rgba(0,0,0,0.2)' }}>
                   <img src={rest.logo_url} style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '50%' }} alt={`${rest.name} logo`} onError={(e)=>{ e.target.style.display='none'; }} />
                </div>
              </div>
              <div className="food-info" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', paddingTop: '30px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <h3 style={{ fontSize: '1.4rem' }}>{rest.name}</h3>
                  <span style={{ background: '#2ed573', color: 'white', padding: '3px 8px', borderRadius: '5px', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '3px' }}>
                    {rest.rating} <Star size={12} fill="white" />
                  </span>
                </div>
                <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '15px', flexGrow: 1 }}>{rest.cuisine}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#888', fontSize: '0.85rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={14} /> {rest.distance} km away</span>
                  <span style={{ color: 'var(--primary)', fontWeight: 600 }}>Explore Menu &rarr;</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
