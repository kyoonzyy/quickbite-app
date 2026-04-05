import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ChefHat, CheckCircle2 } from 'lucide-react';

export const LiveTracking = () => {
  return (
    <div className="container" style={{ padding: '60px 20px', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '40px', borderLeft: '6px solid var(--primary)', paddingLeft: '15px', alignSelf: 'flex-start' }}>
        Live Order Tracking
      </h2>

      <div style={{ background: 'white', padding: '50px', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', width: '100%', maxWidth: '600px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px' }}>
        
        {/* Pulse Map Component */}
        <div style={{ position: 'relative', width: '200px', height: '200px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          {/* Pulsing rings */}
          {[1, 2, 3].map((ring) => (
            <motion.div
              key={ring}
              initial={{ scale: 0.5, opacity: 0.8 }}
              animate={{ scale: 3, opacity: 0 }}
              transition={{ repeat: Infinity, duration: 2, delay: ring * 0.4, ease: "easeOut" }}
              style={{
                position: 'absolute',
                width: '100px', height: '100px',
                border: '2px solid var(--primary)', borderRadius: '50%',
              }}
            />
          ))}
          {/* Center Marker */}
          <div style={{ 
            background: 'var(--primary)', color: 'white', padding: '20px', 
            borderRadius: '50%', zIndex: 10, boxShadow: '0 10px 20px rgba(255,71,87,0.4)',
            display: 'flex', justifyContent: 'center', alignItems: 'center'
          }}>
            <MapPin size={40} />
          </div>
        </div>

        <h3 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Your order is on the way!</h3>

        {/* Timeline */}
        <div style={{ width: '100%', borderLeft: '2px solid #eee', paddingLeft: '20px', marginLeft: '20px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: '-31px', top: 0, background: '#2ed573', borderRadius: '50%', padding: '4px' }}>
              <CheckCircle2 color="white" size={16} />
            </div>
            <h4 style={{ color: '#666' }}>Order Placed</h4>
            <p style={{ fontSize: '0.8rem', color: '#aaa' }}>12:30 PM</p>
          </div>

          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: '-31px', top: 0, background: '#2ed573', borderRadius: '50%', padding: '4px' }}>
              <ChefHat color="white" size={16} />
            </div>
            <h4 style={{ color: '#666' }}>Food Prepared</h4>
            <p style={{ fontSize: '0.8rem', color: '#aaa' }}>12:45 PM</p>
          </div>

          <div style={{ position: 'relative' }}>
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }} 
              transition={{ repeat: Infinity, duration: 1 }}
              style={{ position: 'absolute', left: '-31px', top: 0, background: 'var(--primary)', borderRadius: '50%', padding: '4px' }}
            >
              <MapPin color="white" size={16} />
            </motion.div>
            <h4 style={{ color: 'var(--primary)' }}>Out for Delivery</h4>
            <p style={{ fontSize: '0.8rem', color: '#aaa' }}>Arriving in <span style={{ fontWeight: 800 }}>8 mins</span></p>
          </div>

        </div>

      </div>
    </div>
  );
};
