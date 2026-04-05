import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { CreditCard, Truck, CheckCircle, Smartphone, Landmark, Banknote } from 'lucide-react';

export const Payment = () => {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [status, setStatus] = useState('idle'); // idle, processing, success
  const [paymentMethod, setPaymentMethod] = useState('credit_card');

  const handlePayment = async (e) => {
    e.preventDefault();
    setStatus('processing');
    
    // Simulate payment delay
    await new Promise(r => setTimeout(r, 2000));

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal + (subtotal * 0.05) + 40.00;

    const orderData = {
      customer_name: document.getElementById('name').value || "Guest",
      customer_phone: "123-456-7890",
      customer_address: document.getElementById('address').value || "123 Main St",
      payment_method: paymentMethod,
      total_amount: total,
      items: cart.map(item => ({
        menu_item_id: item.id,
        quantity: item.quantity,
        price: item.price
      }))
    };

    try {
      await axios.post('http://localhost:8000/api/orders', orderData);
      setStatus('success');
      clearCart();
      setTimeout(() => {
        navigate('/live');
      }, 2000);
    } catch(err) {
      console.error(err);
      setStatus('idle');
      alert("Failed to process payment. Try again.");
    }
  };

  if (status === 'success') {
    return (
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '80vh' }}>
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5 }}>
          <CheckCircle size={80} color="#2ed573" />
        </motion.div>
        <h2 style={{ fontSize: '2rem', marginTop: '20px' }}>Payment Successful!</h2>
        <p style={{ color: '#666', marginTop: '10px' }}>Redirecting to live tracking...</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '60px 20px', minHeight: '80vh', maxWidth: '800px' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '40px', borderLeft: '6px solid var(--primary)', paddingLeft: '15px' }}>
        Checkout & Payment
      </h2>

      <motion.form 
        onSubmit={handlePayment}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ background: 'white', padding: '40px', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
      >
        <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Truck size={24} /> Delivery Details
        </h3>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', color: '#666' }}>Full Name</label>
          <input type="text" id="name" required style={{ width: '100%', padding: '15px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '1rem' }} />
        </div>
        <div style={{ marginBottom: '40px' }}>
          <label style={{ display: 'block', marginBottom: '8px', color: '#666' }}>Delivery Address</label>
          <input type="text" id="address" required style={{ width: '100%', padding: '15px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '1rem' }} />
        </div>

        <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          Payment Method
        </h3>
        
        {/* Payment Tabs */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '30px', flexWrap: 'wrap' }}>
          {[
            { id: 'credit_card', icon: CreditCard, label: 'Card' },
            { id: 'upi', icon: Smartphone, label: 'UPI (BHIM/GPay)' },
            { id: 'net_banking', icon: Landmark, label: 'Net Banking' },
            { id: 'cod', icon: Banknote, label: 'Cash' }
          ].map(method => (
            <button
              key={method.id}
              type="button"
              onClick={() => setPaymentMethod(method.id)}
              style={{
                flex: 1,
                minWidth: '120px',
                padding: '15px',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px',
                border: `2px solid ${paymentMethod === method.id ? 'var(--primary)' : '#eee'}`,
                borderRadius: '12px',
                background: paymentMethod === method.id ? 'rgba(255, 71, 87, 0.05)' : 'white',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              <method.icon size={24} color={paymentMethod === method.id ? 'var(--primary)' : '#666'} />
              <span style={{ fontWeight: 600, color: paymentMethod === method.id ? 'var(--primary)' : '#666', fontSize: '0.9rem' }}>
                {method.label}
              </span>
            </button>
          ))}
        </div>

        {/* Dynamic Payment Forms */}
        <div style={{ minHeight: '180px', marginBottom: '40px' }}>
          <AnimatePresence mode="wait">
            {paymentMethod === 'credit_card' && (
              <motion.div key="card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#666' }}>Card Number</label>
                  <input type="text" placeholder="0000 0000 0000 0000" required={paymentMethod === 'credit_card'} style={{ width: '100%', padding: '15px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '1rem' }} />
                </div>
                <div style={{ display: 'flex', gap: '20px' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', marginBottom: '8px', color: '#666' }}>Expiry</label>
                    <input type="text" placeholder="MM/YY" required={paymentMethod === 'credit_card'} style={{ width: '100%', padding: '15px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '1rem' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', marginBottom: '8px', color: '#666' }}>CVC</label>
                    <input type="text" placeholder="123" required={paymentMethod === 'credit_card'} style={{ width: '100%', padding: '15px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '1rem' }} />
                  </div>
                </div>
              </motion.div>
            )}

            {paymentMethod === 'upi' && (
              <motion.div key="upi" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} style={{ textAlign: 'center' }}>
                <p style={{ marginBottom: '20px', color: '#666' }}>Scan QR Code with any UPI App (BHIM, Google Pay, PhonePe)</p>
                <div style={{ background: '#f8f9fa', width: '150px', height: '150px', margin: '0 auto 20px', padding: '10px', borderRadius: '12px', border: '1px solid #ddd' }}>
                  {/* Mock QR generator */}
                  <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=mock@upi&pn=QuickBite" alt="UPI QR Code" style={{ width: '100%' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <hr style={{ flex: 1, border: 'none', borderTop: '1px solid #eee' }} />
                  <span style={{ color: '#aaa', fontSize: '0.9rem' }}>OR ENTER UPI ID</span>
                  <hr style={{ flex: 1, border: 'none', borderTop: '1px solid #eee' }} />
                </div>
                <input type="text" placeholder="user@okhdfcbank" style={{ width: '100%', padding: '15px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '1rem', marginTop: '20px' }} />
              </motion.div>
            )}

            {paymentMethod === 'net_banking' && (
              <motion.div key="net_banking" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#666' }}>Select Bank</label>
                <select style={{ width: '100%', padding: '15px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '1rem', background: 'white' }}>
                  <option>State Bank of India (SBI)</option>
                  <option>HDFC Bank</option>
                  <option>ICICI Bank</option>
                  <option>Axis Bank</option>
                </select>
                <p style={{ marginTop: '20px', fontSize: '0.9rem', color: '#888' }}>You will be redirected to your bank's secure portal to complete the payment.</p>
              </motion.div>
            )}

            {paymentMethod === 'cod' && (
              <motion.div key="cod" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '12px' }}>
                <Banknote size={40} color="var(--primary)" style={{ marginBottom: '15px' }} />
                <h4 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Pay on Delivery</h4>
                <p style={{ color: '#666', fontSize: '0.9rem' }}>Please keep exact change ready. You can also pay the delivery partner via UPI scanner upon arrival.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit" 
          disabled={status === 'processing'}
          className="btn-primary" 
          style={{ width: '100%', padding: '20px', fontSize: '1.2rem', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
        >
          {status === 'processing' ? 'Processing Order...' : 'Confirm & Place Order'}
        </motion.button>
      </motion.form>
    </div>
  );
};
