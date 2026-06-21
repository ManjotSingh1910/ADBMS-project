import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCar, FaCog, FaGasPump } from 'react-icons/fa';

function formatPrice(n) {
  return '₹' + Number(n).toLocaleString('en-IN');
}

const statusConfig = {
  AVAILABLE:   { label: 'Available',   bg: 'rgba(16,185,129,0.15)', color: '#10b981', border: '1px solid rgba(16,185,129,0.4)' },
  RENTED:      { label: 'Rented',      bg: 'rgba(239,68,68,0.15)',  color: '#ef4444', border: '1px solid rgba(239,68,68,0.4)' },
  MAINTENANCE: { label: 'Maintenance', bg: 'rgba(245,158,11,0.15)', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.4)' },
};

export default function VehicleCard({ vehicle }) {
  const navigate = useNavigate();
  const status = statusConfig[vehicle.status] || statusConfig.AVAILABLE;

  const gradientPlaceholder = `linear-gradient(135deg, #1e293b 0%, #0f172a 50%, #1e1b4b 100%)`;

  return (
    <div
      className="glass"
      style={{
        borderRadius: '1rem',
        overflow: 'hidden',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 12px 40px rgba(99,179,237,0.18), 0 4px 16px rgba(0,0,0,0.4)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '';
      }}
      onClick={() => navigate(`/vehicles/${vehicle.id}`)}
    >
      {/* Image */}
      <div style={{ position: 'relative', height: 200, overflow: 'hidden' }}>
        {vehicle.imageUrl ? (
          <img
            src={vehicle.imageUrl}
            alt={`${vehicle.make} ${vehicle.model}`}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            onError={e => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        {/* Fallback gradient */}
        <div style={{
          display: vehicle.imageUrl ? 'none' : 'flex',
          width: '100%',
          height: '100%',
          background: gradientPlaceholder,
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '3.5rem',
        }}>
          🚗
        </div>

        {/* Category badge — top left */}
        <div style={{
          position: 'absolute',
          top: 10,
          left: 10,
          background: 'rgba(99,102,241,0.85)',
          color: '#fff',
          fontSize: '0.72rem',
          fontWeight: 700,
          padding: '0.25rem 0.65rem',
          borderRadius: '2rem',
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          backdropFilter: 'blur(4px)',
        }}>
          {vehicle.category?.name || vehicle.categoryName || 'Vehicle'}
        </div>

        {/* Status badge — top right */}
        <div style={{
          position: 'absolute',
          top: 10,
          right: 10,
          background: status.bg,
          color: status.color,
          border: status.border,
          fontSize: '0.72rem',
          fontWeight: 700,
          padding: '0.25rem 0.65rem',
          borderRadius: '2rem',
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
          backdropFilter: 'blur(4px)',
        }}>
          {status.label}
        </div>

        {/* Gradient overlay at bottom */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 60,
          background: 'linear-gradient(to top, rgba(12,15,28,0.8), transparent)',
          pointerEvents: 'none',
        }} />
      </div>

      {/* Card Body */}
      <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{
          color: 'var(--text-primary)',
          fontSize: '1.1rem',
          fontWeight: 700,
          marginBottom: '0.75rem',
          lineHeight: 1.3,
        }}>
          {vehicle.make} {vehicle.model}
          <span style={{ color: 'var(--text-secondary)', fontWeight: 400, fontSize: '0.9rem', marginLeft: '0.4rem' }}>
            ({vehicle.year})
          </span>
        </h3>

        {/* Specs row */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '1.2rem',
          flexWrap: 'wrap',
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
            <FaCar size={12} color="var(--accent-blue)" />
            {vehicle.seats || 5} Seats
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
            <FaCog size={12} color="var(--accent-blue)" />
            {vehicle.transmission || 'Auto'}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
            <FaGasPump size={12} color="var(--accent-blue)" />
            {vehicle.fuelType || 'Petrol'}
          </span>
        </div>

        {/* Price row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
          <div>
            <span style={{
              fontSize: '1.5rem',
              fontWeight: 800,
              background: 'var(--accent-gradient)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              {formatPrice(vehicle.pricePerDay)}
            </span>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginLeft: '0.3rem' }}>/day</span>
          </div>

          <button
            className="btn btn-primary"
            style={{ fontSize: '0.82rem', padding: '0.45rem 1.1rem' }}
            onClick={e => {
              e.stopPropagation();
              navigate(`/vehicles/${vehicle.id}`);
            }}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
