import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import VehicleCard from '../components/VehicleCard';
import LoadingSpinner from '../components/LoadingSpinner';

const homeCSS = `
@keyframes heroFloat {
  0%, 100% { transform: translateY(0px) rotate(-2deg); }
  50% { transform: translateY(-18px) rotate(2deg); }
}
@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
@keyframes blob1 {
  0%, 100% { transform: translate(0,0) scale(1); }
  33% { transform: translate(60px,-40px) scale(1.1); }
  66% { transform: translate(-40px,30px) scale(0.9); }
}
@keyframes blob2 {
  0%, 100% { transform: translate(0,0) scale(1); }
  33% { transform: translate(-60px,40px) scale(0.9); }
  66% { transform: translate(40px,-30px) scale(1.1); }
}
@keyframes fadeUp {
  from { opacity:0; transform:translateY(30px); }
  to   { opacity:1; transform:translateY(0); }
}
@keyframes shimmer {
  0% { background-position: -400px 0; }
  100% { background-position: 400px 0; }
}
.hero-section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background: var(--bg-primary);
  text-align: center;
}
.hero-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
}
.hero-content {
  position: relative;
  z-index: 2;
  max-width: 760px;
  padding: 2rem;
  animation: fadeUp 0.8s ease both;
}
.hero-badge {
  display: inline-block;
  padding: 0.35rem 1.1rem;
  border-radius: 2rem;
  border: 1px solid rgba(99,102,241,0.4);
  background: rgba(99,102,241,0.1);
  color: #a5b4fc;
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 1.5rem;
}
.hero-title {
  font-size: clamp(2.5rem, 7vw, 4.5rem);
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: 1.25rem;
  color: var(--text-primary);
}
.hero-title .gradient-text {
  background: linear-gradient(135deg, #60a5fa, #a78bfa, #f472b6);
  background-size: 200% 200%;
  animation: gradientShift 4s ease infinite;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.hero-subtitle {
  color: var(--text-secondary);
  font-size: 1.15rem;
  line-height: 1.7;
  max-width: 540px;
  margin: 0 auto 2.5rem;
}
.hero-car {
  font-size: 5rem;
  animation: heroFloat 3s ease-in-out infinite;
  display: block;
  margin-bottom: 2rem;
  filter: drop-shadow(0 10px 30px rgba(99,179,237,0.3));
}
.stats-bar {
  background: var(--bg-secondary);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  padding: 2.5rem 2rem;
}
.stat-item {
  text-align: center;
}
.stat-number {
  font-size: 2.2rem;
  font-weight: 900;
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1.1;
}
.stat-label {
  color: var(--text-secondary);
  font-size: 0.9rem;
  margin-top: 0.25rem;
}
.section {
  padding: 5rem 2rem;
}
.section-title {
  text-align: center;
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: 0.75rem;
}
.section-subtitle {
  text-align: center;
  color: var(--text-secondary);
  font-size: 1rem;
  max-width: 520px;
  margin: 0 auto 3.5rem;
  line-height: 1.7;
}
.step-circle {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--accent-gradient);
  color: #fff;
  font-size: 1.5rem;
  font-weight: 900;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.25rem;
  box-shadow: 0 4px 24px rgba(99,102,241,0.4);
}
.feature-card {
  padding: 2rem;
  border-radius: 1rem;
  text-align: center;
  transition: transform 0.25s;
}
.feature-card:hover { transform: translateY(-4px); }
.feature-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  display: block;
}
.cta-banner {
  background: linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #1e1b4b 100%);
  padding: 5rem 2rem;
  text-align: center;
  position: relative;
  overflow: hidden;
}
.shimmer-card {
  border-radius: 1rem;
  overflow: hidden;
  background: var(--bg-card);
  border: 1px solid var(--border);
}
.shimmer-line {
  background: linear-gradient(90deg, rgba(255,255,255,0.03) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.03) 75%);
  background-size: 400px 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 0.4rem;
}
`;

let homeCSSInjected = false;
function injectHomeCSS() {
  if (homeCSSInjected) return;
  const el = document.createElement('style');
  el.textContent = homeCSS;
  document.head.appendChild(el);
  homeCSSInjected = true;
}

function SkeletonCard() {
  return (
    <div className="shimmer-card">
      <div className="shimmer-line" style={{ height: 200, borderRadius: 0 }} />
      <div style={{ padding: '1.25rem' }}>
        <div className="shimmer-line" style={{ height: 20, marginBottom: 12, width: '70%' }} />
        <div className="shimmer-line" style={{ height: 14, marginBottom: 8, width: '90%' }} />
        <div className="shimmer-line" style={{ height: 14, width: '60%' }} />
      </div>
    </div>
  );
}

export default function Home() {
  injectHomeCSS();
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/vehicles?status=AVAILABLE&size=6')
      .then(res => {
        const data = res.data;
        setVehicles(Array.isArray(data) ? data.slice(0, 6) : (data.content || data.vehicles || []).slice(0, 6));
      })
      .catch(() => setVehicles([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero-section">
        {/* Animated blobs */}
        <div className="hero-blob" style={{
          width: 600, height: 600,
          top: '-15%', left: '-10%',
          background: 'rgba(99,102,241,0.12)',
          animation: 'blob1 12s ease-in-out infinite',
        }} />
        <div className="hero-blob" style={{
          width: 500, height: 500,
          bottom: '-15%', right: '-10%',
          background: 'rgba(168,85,247,0.10)',
          animation: 'blob2 14s ease-in-out infinite',
        }} />
        <div className="hero-blob" style={{
          width: 350, height: 350,
          top: '30%', right: '5%',
          background: 'rgba(59,130,246,0.08)',
          animation: 'blob1 16s ease-in-out infinite reverse',
        }} />

        <div className="hero-content">
          <span className="hero-badge">🚀 India's #1 Vehicle Rental Platform</span>
          <span className="hero-car">🚗</span>
          <h1 className="hero-title">
            Find Your <span className="gradient-text">Perfect Ride</span><br />
            Today
          </h1>
          <p className="hero-subtitle">
            Explore a fleet of 500+ premium vehicles at unbeatable prices.
            Book in minutes, drive in style — anytime, anywhere across India.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" style={{ fontSize: '1rem', padding: '0.875rem 2.25rem' }}
              onClick={() => navigate('/vehicles')}>
              🔍 Browse Vehicles
            </button>
            <button className="btn btn-secondary" style={{ fontSize: '1rem', padding: '0.875rem 2.25rem' }}
              onClick={() => navigate('/register')}>
              ✨ Sign Up Free
            </button>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginTop: '1.5rem' }}>
            No credit card required · Free cancellation · 24/7 support
          </p>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <div className="stats-bar">
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '2rem' }}>
          {[
            { number: '500+',   label: 'Vehicles Available' },
            { number: '10,000+', label: 'Happy Customers' },
            { number: '50+',    label: 'Cities Covered' },
            { number: '24/7',   label: 'Customer Support' },
          ].map(s => (
            <div key={s.number} className="stat-item">
              <div className="stat-number">{s.number}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <section className="section" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">Get behind the wheel in three simple steps</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2.5rem', maxWidth: 800, margin: '0 auto' }}>
            {[
              { step: '1', icon: '🔍', title: 'Search & Filter', desc: 'Browse our wide selection of vehicles. Filter by category, price, and location.' },
              { step: '2', icon: '📅', title: 'Book Instantly', desc: 'Select your dates, fill in pickup details, and confirm your booking in seconds.' },
              { step: '3', icon: '🚀', title: 'Drive & Enjoy', desc: 'Pick up your vehicle, hit the road, and enjoy your journey with zero worries.' },
            ].map(s => (
              <div key={s.step} className="glass" style={{ padding: '2.5rem 2rem', borderRadius: '1.25rem', textAlign: 'center' }}>
                <div className="step-circle">{s.step}</div>
                <div style={{ fontSize: '2.2rem', marginBottom: '1rem' }}>{s.icon}</div>
                <h3 style={{ color: 'var(--text-primary)', fontWeight: 700, marginBottom: '0.75rem', fontSize: '1.15rem' }}>{s.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED VEHICLES ── */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <h2 className="section-title">Featured Vehicles</h2>
          <p className="section-subtitle">Hand-picked selection of our most popular rides</p>

          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : vehicles.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {vehicles.map(v => <VehicleCard key={v.id} vehicle={v} />)}
            </div>
          ) : (
            <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '3rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚗</div>
              <p>No vehicles available right now. Check back soon!</p>
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <button className="btn btn-primary" style={{ fontSize: '1rem', padding: '0.875rem 2.5rem' }}
              onClick={() => navigate('/vehicles')}>
              View All Vehicles →
            </button>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="section" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h2 className="section-title">Why Choose DriveEase?</h2>
          <p className="section-subtitle">We go the extra mile so you can too</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {[
              { icon: '💰', title: 'Best Prices', desc: 'Guaranteed lowest prices with no hidden fees. Pay only for what you need.', color: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.2)' },
              { icon: '🚙', title: 'Wide Selection', desc: '500+ vehicles across 20+ categories — from hatchbacks to luxury SUVs.', color: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.2)' },
              { icon: '⚡', title: 'Easy Booking', desc: 'Book in under 2 minutes. Instant confirmation. Flexible cancellation.', color: 'rgba(139,92,246,0.08)', border: 'rgba(139,92,246,0.2)' },
              { icon: '🛡️', title: '24/7 Support', desc: 'Round-the-clock customer support via phone, email, and live chat.', color: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)' },
            ].map(f => (
              <div key={f.title} className="feature-card glass" style={{ background: f.color, borderColor: f.border }}>
                <span className="feature-icon">{f.icon}</span>
                <h3 style={{ color: 'var(--text-primary)', fontWeight: 700, marginBottom: '0.75rem', fontSize: '1.1rem' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="cta-banner">
        <div style={{ position: 'absolute', inset: 0, background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%239C92AC\' fill-opacity=\'0.03\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")', pointerEvents: 'none', opacity: 0.4 }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 700, margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: 900,
            color: '#fff',
            marginBottom: '1rem',
            textShadow: '0 2px 20px rgba(0,0,0,0.3)',
          }}>
            Ready to Hit the Road? 🚀
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1.1rem', marginBottom: '2.5rem', lineHeight: 1.7 }}>
            Join 10,000+ satisfied customers who trust DriveEase for their every journey.
            Sign up today and get 10% off your first booking!
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="btn btn-primary"
              style={{ fontSize: '1.05rem', padding: '0.9rem 2.5rem', boxShadow: '0 4px 24px rgba(99,102,241,0.5)' }}
              onClick={() => navigate('/vehicles')}
            >
              Book Now →
            </button>
            <button
              className="btn btn-secondary"
              style={{ fontSize: '1.05rem', padding: '0.9rem 2.5rem', borderColor: 'rgba(255,255,255,0.3)', color: '#fff' }}
              onClick={() => navigate('/register')}
            >
              Create Account
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
