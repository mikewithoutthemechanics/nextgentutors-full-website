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

export default function Register() {
  const [role, setRole] = useState('student');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call to /api/auth
    setTimeout(() => {
      setLoading(false);
      alert('Registration successful! Redirecting...');
      window.location.href = role === 'student' ? '/dashboard/student' : '/dashboard/tutor';
    }, 1500);
  };

  return (
    <main className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Background3D />
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-3"></div>
      </div>

      <Navbar />

      <section style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '140px 24px 60px' }}>
        <motion.div 
          className="glass"
          style={{ width: '100%', maxWidth: '500px', padding: '40px' }}
          initial="initial"
          animate="animate"
          variants={fadeInUp}
        >
          <h2 style={{ fontSize: '2rem', marginBottom: '24px', textAlign: 'center' }}>Create an Account</h2>
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '32px' }}>Join NextGen Tutors and start your journey.</p>
          
          <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
            <button 
              className={`btn ${role === 'student' ? 'btn-primary' : 'btn-outline'}`} 
              style={{ flex: 1 }}
              onClick={() => setRole('student')}
            >I'm a Student</button>
            <button 
              className={`btn ${role === 'tutor' ? 'btn-primary' : 'btn-outline'}`} 
              style={{ flex: 1 }}
              onClick={() => setRole('tutor')}
            >I'm a Tutor</button>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '8px' }}>First Name</label>
                <input required type="text" placeholder="John" className="glass" style={{ width: '100%', padding: '12px', color: 'white', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', outline: 'none' }} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Last Name</label>
                <input required type="text" placeholder="Doe" className="glass" style={{ width: '100%', padding: '12px', color: 'white', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', outline: 'none' }} />
              </div>
            </div>
            
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Email Address</label>
              <input required type="email" placeholder="you@example.com" className="glass" style={{ width: '100%', padding: '12px', color: 'white', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', outline: 'none' }} />
            </div>
            
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Password</label>
              <input required type="password" placeholder="••••••••" className="glass" style={{ width: '100%', padding: '12px', color: 'white', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', outline: 'none' }} />
            </div>

            {role === 'tutor' && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Upload ID Document (PDF/JPG)</label>
                  <input required type="file" accept=".pdf,.jpg,.jpeg,.png" className="glass" style={{ width: '100%', padding: '12px', color: 'white', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', outline: 'none' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Upload Qualifications/CV</label>
                  <input required type="file" accept=".pdf,.doc,.docx" className="glass" style={{ width: '100%', padding: '12px', color: 'white', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', outline: 'none' }} />
                </div>
              </motion.div>
            )}

            <button disabled={loading} type="submit" className="btn btn-secondary" style={{ width: '100%', marginTop: '8px' }}>
              {loading ? 'Processing...' : 'Sign Up'}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '24px' }}>
            Already have an account? <a href="/login" style={{ color: 'var(--primary-light)', fontWeight: '600' }}>Sign in</a>
          </p>
        </motion.div>
      </section>
    </main>
  );
}
