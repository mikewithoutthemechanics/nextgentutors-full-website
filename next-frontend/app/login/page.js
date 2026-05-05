'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Background3D from '@/components/Background3D';
import { motion } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'login', email, password })
      });
      const data = await res.json();
      
      if (data.success) {
        const role = data.user?.role;
        alert(`Success! Logged in as ${role}: ${data.user.firstName} ${data.user.lastName}`);
        
        if (role === 'administrator') {
          window.location.href = '/dashboard/admin';
        } else if (role === 'tutor') {
          window.location.href = '/dashboard/tutor';
        } else {
          window.location.href = '/dashboard/student';
        }
      } else {
        alert(data.error || 'Login failed. Please check your credentials.');
      }
    } catch (error) {
      alert('Error during login. System may be offline.');
    }
    setLoading(false);
  };

  return (
    <main className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Background3D />
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      <Navbar />

      <section style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '140px 24px 60px' }}>
        <motion.div 
          className="glass"
          style={{ width: '100%', maxWidth: '400px', padding: '40px' }}
          initial="initial"
          animate="animate"
          variants={fadeInUp}
        >
          <h2 style={{ fontSize: '2rem', marginBottom: '24px', textAlign: 'center' }}>Welcome Back</h2>
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '32px' }}>Sign in to continue to NextGen Tutors</p>
          
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com" 
                className="glass" 
                style={{ width: '100%', padding: '12px', color: 'white', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', outline: 'none' }} 
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="glass" 
                style={{ width: '100%', padding: '12px', color: 'white', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', outline: 'none' }} 
              />
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input type="checkbox" style={{ accentColor: 'var(--primary)' }} />
                <span style={{ color: 'var(--text-muted)' }}>Remember me</span>
              </label>
              <a href="#" style={{ color: 'var(--primary-light)' }}>Forgot password?</a>
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }}>
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '24px' }}>
            Don't have an account? <a href="/register" style={{ color: 'var(--primary-light)', fontWeight: '600' }}>Sign up</a>
          </p>
        </motion.div>
      </section>
    </main>
  );
}
