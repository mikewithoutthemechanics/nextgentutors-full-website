import React, { useEffect, useState } from 'react';
import './index.css';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app-container">
      {/* Background Blobs for Glassmorphism */}
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <div className="logo">
            <div className="logo-dot"></div>
            NextGen Tutors
          </div>
          <div className="nav-links">
            <a href="#home" className="nav-link">Home</a>
            <a href="#tutors" className="nav-link">Find a Tutor</a>
            <a href="#how-it-works" className="nav-link">How it Works</a>
            <a href="#login" className="nav-link">Log in</a>
            <a href="#get-started" className="btn btn-primary">Get Started</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="badge">✨ South Africa's Premier Platform</div>
            <h1 className="hero-title">
              Unlock Your <span className="text-gradient">Potential</span> With Expert Tutors
            </h1>
            <p className="hero-description">
              Connect with top-rated tutors across South Africa. Real-time bookings, interactive sessions, and an intelligent dashboard designed for your success.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary">Find Your Tutor</button>
              <button className="btn btn-outline">Explore Courses</button>
            </div>
            
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-value">500+</span>
                <span className="stat-label">Verified Tutors</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">4.9/5</span>
                <span className="stat-label">Average Rating</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">10k+</span>
                <span className="stat-label">Sessions Completed</span>
              </div>
            </div>
          </div>
          
          <div className="hero-visual">
            <img 
              src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
              alt="Student learning online" 
              className="dashboard-mockup"
            />
            
            <div className="glass floating-card card-1">
              <div className="card-icon">👨‍🏫</div>
              <div className="card-info">
                <h4>David M.</h4>
                <p>Mathematics Expert • ⭐ 5.0</p>
              </div>
            </div>
            
            <div className="glass floating-card card-2">
              <div className="card-icon">🎯</div>
              <div className="card-info">
                <h4>Session Booked!</h4>
                <p>Tomorrow at 14:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="how-it-works">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">A Smarter Way to <span className="text-gradient">Learn</span></h2>
            <p className="section-desc">Our platform provides everything you need to excel, all in one seamless experience.</p>
          </div>
          
          <div className="features-grid">
            <div className="glass feature-card">
              <div className="feature-icon">📅</div>
              <h3>Instant Booking</h3>
              <p>Schedule sessions instantly with our intelligent availability calendar. No more back-and-forth emails.</p>
            </div>
            
            <div className="glass feature-card">
              <div className="feature-icon">📈</div>
              <h3>Progress Tracking</h3>
              <p>Monitor your achievements, session history, and learning milestones right from your dynamic dashboard.</p>
            </div>
            
            <div className="glass feature-card">
              <div className="feature-icon">🎓</div>
              <h3>LMS Integration</h3>
              <p>Access study materials, session recordings, and quizzes automatically generated after each lesson.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
