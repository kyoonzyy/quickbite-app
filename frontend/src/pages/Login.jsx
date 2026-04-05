import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Mail, Lock, User, Eye, EyeOff, Utensils, ArrowRight, ShieldCheck } from 'lucide-react';

export const Login = () => {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const endpoint = mode === 'login' ? '/api/login' : '/api/register';
      const payload = mode === 'login'
        ? { email: form.email, password: form.password }
        : { name: form.name, email: form.email, password: form.password };
      const { data } = await axios.post(`http://localhost:8000${endpoint}`, payload);
      login(data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.detail || 'Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)',
      padding: '20px', position: 'relative', overflow: 'hidden'
    }}>
      {/* Decorative blobs */}
      <div style={{ position: 'absolute', width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,71,87,0.15) 0%, transparent 70%)',
        top: '-150px', right: '-100px', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,71,87,0.1) 0%, transparent 70%)',
        bottom: '-100px', left: '-100px', pointerEvents: 'none' }} />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.1)', borderRadius: '24px',
          padding: '50px', width: '100%', maxWidth: '440px',
          boxShadow: '0 25px 60px rgba(0,0,0,0.4)'
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '35px' }}>
          <div style={{ background: '#ff4757', borderRadius: '12px', padding: '10px', display: 'flex' }}>
            <Utensils size={24} color="white" />
          </div>
          <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'white', letterSpacing: '-0.5px' }}>QuickBite</span>
        </Link>

        {/* Tab switcher */}
        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.08)', borderRadius: '12px', padding: '4px', marginBottom: '35px' }}>
          {['login', 'register'].map(tab => (
            <button
              key={tab}
              onClick={() => { setMode(tab); setError(''); setForm({ name: '', email: '', password: '' }); }}
              style={{
                flex: 1, padding: '12px', border: 'none', borderRadius: '9px', cursor: 'pointer',
                fontWeight: 600, fontSize: '0.95rem', transition: 'all 0.3s',
                background: mode === tab ? '#ff4757' : 'transparent',
                color: mode === tab ? 'white' : 'rgba(255,255,255,0.5)',
              }}
            >
              {tab === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, x: mode === 'login' ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <h2 style={{ color: 'white', fontSize: '1.6rem', fontWeight: 700, marginBottom: '8px' }}>
              {mode === 'login' ? 'Welcome back!' : 'Join QuickBite'}
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '30px', fontSize: '0.9rem' }}>
              {mode === 'login' ? 'Sign in to your account to continue.' : 'Create your account and start ordering.'}
            </p>

            <form onSubmit={handleSubmit}>
              {/* Name field — register only */}
              {mode === 'register' && (
                <div style={{ marginBottom: '18px' }}>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', marginBottom: '8px', fontWeight: 500 }}>
                    Full Name
                  </label>
                  <div style={{ position: 'relative' }}>
                    <User size={18} color="rgba(255,255,255,0.4)" style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input
                      name="name" type="text" required value={form.name} onChange={handleChange}
                      placeholder="Enter your name"
                      style={{
                        width: '100%', padding: '14px 14px 14px 46px',
                        background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
                        borderRadius: '12px', color: 'white', fontSize: '0.95rem', outline: 'none',
                        boxSizing: 'border-box', transition: 'border 0.2s'
                      }}
                      onFocus={e => e.target.style.borderColor = '#ff4757'}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div style={{ marginBottom: '18px' }}>
                <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', marginBottom: '8px', fontWeight: 500 }}>
                  Email Address
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} color="rgba(255,255,255,0.4)" style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    name="email" type="email" required value={form.email} onChange={handleChange}
                    placeholder="you@example.com"
                    style={{
                      width: '100%', padding: '14px 14px 14px 46px',
                      background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
                      borderRadius: '12px', color: 'white', fontSize: '0.95rem', outline: 'none',
                      boxSizing: 'border-box', transition: 'border 0.2s'
                    }}
                    onFocus={e => e.target.style.borderColor = '#ff4757'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
                  />
                </div>
              </div>

              {/* Password */}
              <div style={{ marginBottom: '25px' }}>
                <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', marginBottom: '8px', fontWeight: 500 }}>
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <Lock size={18} color="rgba(255,255,255,0.4)" style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    name="password" type={showPass ? 'text' : 'password'} required value={form.password}
                    onChange={handleChange} placeholder="••••••••" minLength={6}
                    style={{
                      width: '100%', padding: '14px 46px 14px 46px',
                      background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
                      borderRadius: '12px', color: 'white', fontSize: '0.95rem', outline: 'none',
                      boxSizing: 'border-box', transition: 'border 0.2s'
                    }}
                    onFocus={e => e.target.style.borderColor = '#ff4757'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
                  />
                  <button
                    type="button" onClick={() => setShowPass(p => !p)}
                    style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}
                  >
                    {showPass ? <EyeOff size={18} color="rgba(255,255,255,0.4)" /> : <Eye size={18} color="rgba(255,255,255,0.4)" />}
                  </button>
                </div>
              </div>

              {/* Error message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}
                  style={{ background: 'rgba(255,71,87,0.15)', border: '1px solid rgba(255,71,87,0.3)',
                    borderRadius: '10px', padding: '12px 15px', color: '#ff6b6b',
                    fontSize: '0.85rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  ⚠️ {error}
                </motion.div>
              )}

              {/* Submit */}
              <motion.button
                type="submit" disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                style={{
                  width: '100%', padding: '15px', borderRadius: '12px', border: 'none',
                  background: loading ? 'rgba(255,71,87,0.5)' : 'linear-gradient(135deg, #ff4757, #ff6b35)',
                  color: 'white', fontSize: '1rem', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                  boxShadow: '0 8px 20px rgba(255,71,87,0.4)', transition: 'opacity 0.2s'
                }}
              >
                {loading
                  ? <span>Please wait...</span>
                  : <><span>{mode === 'login' ? 'Sign In' : 'Create Account'}</span><ArrowRight size={18} /></>
                }
              </motion.button>
            </form>

            {/* Security note */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginTop: '24px', color: 'rgba(255,255,255,0.3)', fontSize: '0.78rem' }}>
              <ShieldCheck size={13} />
              <span>Secured with end-to-end encryption</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
