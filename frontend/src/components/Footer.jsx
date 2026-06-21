import React from 'react';
import { Link } from 'react-router-dom';

const footerStyles = {
  wrapper: {
    background: '#070b14',
    borderTop: '1px solid transparent',
    borderImage: 'linear-gradient(90deg, var(--accent-blue), var(--accent-violet)) 1',
    paddingTop: '3.5rem',
  },
  inner: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 2rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '3rem',
    paddingBottom: '3rem',
  },
  logoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
    marginBottom: '1rem',
  },
  logoEmoji: {
    fontSize: '1.8rem',
  },
  logoText: {
    fontSize: '1.5rem',
    fontWeight: 800,
    background: 'var(--accent-gradient)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  tagline: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    lineHeight: 1.7,
    maxWidth: 240,
  },
  colHeading: {
    color: 'var(--text-primary)',
    fontWeight: 700,
    fontSize: '1rem',
    marginBottom: '1.2rem',
    letterSpacing: '0.03em',
    textTransform: 'uppercase',
  },
  linkList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.65rem',
  },
  link: {
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    fontSize: '0.92rem',
    transition: 'color 0.2s',
  },
  contactItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.6rem',
    color: 'var(--text-secondary)',
    fontSize: '0.92rem',
    marginBottom: '0.65rem',
  },
  contactIcon: {
    fontSize: '1rem',
    marginTop: '0.1rem',
    flexShrink: 0,
  },
  divider: {
    border: 'none',
    borderTop: '1px solid var(--border)',
    margin: '0 2rem',
  },
  bottomBar: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '1.4rem 2rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '0.75rem',
  },
  copyright: {
    color: 'var(--text-secondary)',
    fontSize: '0.85rem',
  },
  social: {
    display: 'flex',
    gap: '0.75rem',
  },
  socialBtn: {
    width: 34,
    height: 34,
    borderRadius: '50%',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={footerStyles.wrapper}>
      <div style={footerStyles.inner}>
        <div style={footerStyles.grid}>
          {/* About Column */}
          <div>
            <div style={footerStyles.logoRow}>
              <span style={footerStyles.logoEmoji}>🚗</span>
              <span style={footerStyles.logoText}>DriveEase</span>
            </div>
            <p style={footerStyles.tagline}>
              Your trusted partner for hassle-free vehicle rentals. Drive the car of your dreams at unbeatable prices.
            </p>
            <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.6rem' }}>
              {['🐦', '📘', '📸', '💼'].map((icon, i) => (
                <span
                  key={i}
                  style={footerStyles.socialBtn}
                  role="button"
                  aria-label="social"
                >
                  {icon}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 style={footerStyles.colHeading}>Quick Links</h4>
            <ul style={footerStyles.linkList}>
              {[
                { label: 'Home', to: '/' },
                { label: 'Browse Vehicles', to: '/vehicles' },
                { label: 'Login', to: '/login' },
                { label: 'Register', to: '/register' },
                { label: 'My Dashboard', to: '/dashboard' },
              ].map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    style={footerStyles.link}
                    onMouseEnter={e => (e.target.style.color = 'var(--accent-blue)')}
                    onMouseLeave={e => (e.target.style.color = 'var(--text-secondary)')}
                  >
                    → {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 style={footerStyles.colHeading}>Services</h4>
            <ul style={footerStyles.linkList}>
              {[
                'Car Rentals',
                'SUV Rentals',
                'Bike Rentals',
                'Long-term Leasing',
                'Corporate Rentals',
                'Airport Pickup',
              ].map(s => (
                <li key={s}>
                  <span style={footerStyles.link}>→ {s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 style={footerStyles.colHeading}>Contact Us</h4>
            <div style={footerStyles.contactItem}>
              <span style={footerStyles.contactIcon}>📍</span>
              <span>123 Drive Avenue, Mumbai, Maharashtra 400001, India</span>
            </div>
            <div style={footerStyles.contactItem}>
              <span style={footerStyles.contactIcon}>📞</span>
              <span>+91 98765 43210</span>
            </div>
            <div style={footerStyles.contactItem}>
              <span style={footerStyles.contactIcon}>📧</span>
              <span>support@driveease.in</span>
            </div>
            <div style={footerStyles.contactItem}>
              <span style={footerStyles.contactIcon}>⏰</span>
              <span>Mon – Sun: 8:00 AM – 10:00 PM</span>
            </div>
          </div>
        </div>
      </div>

      <hr style={footerStyles.divider} />

      <div style={footerStyles.bottomBar}>
        <p style={footerStyles.copyright}>
          © {year} DriveEase. All rights reserved. Made with ❤️ in India.
        </p>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map(item => (
            <span
              key={item}
              style={{ ...footerStyles.link, cursor: 'pointer' }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
