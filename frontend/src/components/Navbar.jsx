import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  FaCar, FaBars, FaTimes, FaUser, FaSignOutAlt,
  FaChevronDown, FaTachometerAlt, FaShieldAlt
} from 'react-icons/fa'
import './Navbar.css'

export default function Navbar() {
  const { isAuthenticated, isAdmin, user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setDropdownOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U'

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <FaCar className="navbar__logo-icon" />
          <span className="navbar__logo-text">DriveEase</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar__links">
          <Link to="/" className={`navbar__link${location.pathname === '/' ? ' active' : ''}`}>
            Home
          </Link>
          <Link to="/vehicles" className={`navbar__link${location.pathname.startsWith('/vehicles') ? ' active' : ''}`}>
            Vehicles
          </Link>
          {isAdmin && (
            <Link to="/admin" className={`navbar__link navbar__link--admin${location.pathname.startsWith('/admin') ? ' active' : ''}`}>
              <FaShieldAlt />
              Admin
            </Link>
          )}
        </nav>

        {/* Desktop Actions */}
        <div className="navbar__actions">
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className={`btn btn-secondary btn-sm${location.pathname.startsWith('/dashboard') ? ' active' : ''}`}
              >
                <FaTachometerAlt />
                Dashboard
              </Link>
              <div className="navbar__dropdown" ref={dropdownRef}>
                <button
                  className="navbar__avatar-btn"
                  onClick={() => setDropdownOpen((o) => !o)}
                  aria-expanded={dropdownOpen}
                >
                  <div className="navbar__avatar">{initials}</div>
                  <span className="navbar__username">{user?.name?.split(' ')[0]}</span>
                  <FaChevronDown className={`navbar__chevron${dropdownOpen ? ' rotated' : ''}`} />
                </button>
                {dropdownOpen && (
                  <div className="navbar__dropdown-menu glass">
                    <div className="navbar__dropdown-header">
                      <div className="navbar__avatar navbar__avatar--lg">{initials}</div>
                      <div>
                        <div className="navbar__dropdown-name">{user?.name}</div>
                        <div className="navbar__dropdown-email">{user?.email}</div>
                      </div>
                    </div>
                    <div className="navbar__dropdown-divider" />
                    <Link to="/dashboard/profile" className="navbar__dropdown-item">
                      <FaUser /> My Profile
                    </Link>
                    <Link to="/dashboard/bookings" className="navbar__dropdown-item">
                      <FaCar /> My Bookings
                    </Link>
                    <div className="navbar__dropdown-divider" />
                    <button className="navbar__dropdown-item navbar__dropdown-item--danger" onClick={handleLogout}>
                      <FaSignOutAlt /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Sign Up Free</Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="navbar__hamburger"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="navbar__mobile glass">
          <Link to="/" className="navbar__mobile-link">Home</Link>
          <Link to="/vehicles" className="navbar__mobile-link">Vehicles</Link>
          {isAuthenticated && (
            <>
              <Link to="/dashboard" className="navbar__mobile-link">Dashboard</Link>
              <Link to="/dashboard/bookings" className="navbar__mobile-link">My Bookings</Link>
              <Link to="/dashboard/profile" className="navbar__mobile-link">Profile</Link>
              {isAdmin && <Link to="/admin" className="navbar__mobile-link">Admin Panel</Link>}
              <button className="navbar__mobile-link navbar__mobile-link--danger" onClick={handleLogout}>
                Sign Out
              </button>
            </>
          )}
          {!isAuthenticated && (
            <>
              <Link to="/login" className="navbar__mobile-link">Login</Link>
              <Link to="/register" className="navbar__mobile-link">Sign Up Free</Link>
            </>
          )}
        </div>
      )}
    </header>
  )
}
