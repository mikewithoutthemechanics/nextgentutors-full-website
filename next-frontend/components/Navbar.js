'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      style={{
        background: scrolled ? 'rgba(10,10,10,0.7)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--ngt-border)' : '1px solid transparent',
        transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)'
      }}
    >
      <div className="container nav-container" style={{ padding: '0 40px' }}>
        <Link href="/" className="logo" style={{ fontSize: '1.6rem' }}>
          <motion.div 
            className="logo-dot"
            animate={{ scale: [1, 1.2, 1], opacity: [1, 0.8, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
          />
          NextGen<span style={{ color: 'var(--ngt-accent)' }}>Tutors</span>
        </Link>
        <div className="nav-links" style={{ gap: '40px' }}>
          {['Home', 'Tutors', 'How it Works', 'Log in'].map((item) => (
            <Link 
              key={item}
              href={item === 'Tutors' ? '/tutors' : item === 'Home' ? '/' : `/#${item.toLowerCase().replace(/ /g, '-')}`} 
              className="nav-link"
              style={{ position: 'relative' }}
            >
              {item}
            </Link>
          ))}
          <Link href="/register" className="ngt-btn ngt-btn--solid" style={{ padding: '12px 28px', fontSize: '0.9rem' }}>
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}
