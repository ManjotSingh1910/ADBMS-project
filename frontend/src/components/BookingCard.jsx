import React from 'react';
import { Link } from 'react-router-dom';
import { FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';

function formatPrice(n) {
  return '₹' + Number(n).toLocaleString('en-IN');
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

const statusConfig = {
  PENDING:   { label: 'Pending',   className: 'badge badge-pending' },
  CONFIRMED: { label: 'Confirmed', className: 'badge badge-confirmed' },
  CANCELLED: { label: 'Cancelled', className: 'badge badge-cancelled' },
  COMPLETED: { label: 'Completed', className: 'badge badge-completed' },
};

const paymentConfig = {
  PENDING: { label: 'Unpaid',  className: 'badge badge-pending' },
  PAID:    { label: 'Paid',    className: 'badge badge-paid' },
  FAILED:  { label: 'Failed',  className: 'badge badge-failed' },
  REFUNDED:{ label: 'Refunded',className: 'badge badge-cancelled' },
};

export default function BookingCard({ booking, onCancel }) {
  const vehicle   = booking.vehicle || {};
  const status    = statusConfig[booking.status]         || { label: booking.status,        className: 'badge' };
  const payment   = paymentConfig[booking.paymentStatus] || { label: booking.paymentStatus, className: 'badge' };

  const canCancel = booking.status === 'PENDING' || booking.status === 'CONFIRMED';

  return (
    <div
      className="glass"
      style={{
        borderRadius: '0.875rem',
        padding: '1.25rem',
        display: 'flex',
        gap: '1.25rem',
        alignItems: 'flex-start',
        transition: 'box-shadow 0.2s',
        marginBottom: '1rem',
      }}
    >
      {/* Vehicle thumbnail */}
      <div style={{
        width: 80,
        height: 80,
        borderRadius: '0.625rem',
        overflow: 'hidden',
        flexShrink: 0,
        background: 'linear-gradient(135deg, #1e293b, #1e1b4b)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.8rem',
      }}>
        {vehicle.imageUrl ? (
          <img
            src={vehicle.imageUrl}
            alt={vehicle.make}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={e => { e.target.style.display = 'none'; }}
          />
        ) : '🚗'}
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.6rem' }}>
          <h4 style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '1rem', margin: 0 }}>
            {vehicle.make} {vehicle.model} {vehicle.year && `(${vehicle.year})`}
          </h4>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span className={status.className}>{status.label}</span>
            <span className={payment.className}>{payment.label}</span>
          </div>
        </div>

        {/* Booking ID */}
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', marginBottom: '0.55rem' }}>
          Booking ID: <strong style={{ color: 'var(--accent-blue)' }}>#{booking.id}</strong>
        </p>

        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
          {/* Dates */}
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            <FaCalendar size={12} color="var(--accent-blue)" />
            {formatDate(booking.pickupDate)} → {formatDate(booking.returnDate)}
          </span>
          {/* Location */}
          {booking.pickupLocation && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              <FaMapMarkerAlt size={12} color="var(--accent-violet)" />
              {booking.pickupLocation}
            </span>
          )}
        </div>

        {/* Footer row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
          <span style={{
            fontSize: '1.25rem',
            fontWeight: 800,
            background: 'var(--accent-gradient)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            {formatPrice(booking.totalCost)}
          </span>

          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <Link
              to={`/payment/${booking.id}`}
              style={{
                fontSize: '0.8rem',
                padding: '0.35rem 0.85rem',
                borderRadius: '0.5rem',
                border: '1px solid var(--border)',
                color: 'var(--text-secondary)',
                textDecoration: 'none',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.target.style.borderColor = 'var(--accent-blue)'; e.target.style.color = 'var(--accent-blue)'; }}
              onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--text-secondary)'; }}
            >
              View Details
            </Link>
            {canCancel && onCancel && (
              <button
                className="btn btn-danger"
                style={{ fontSize: '0.8rem', padding: '0.35rem 0.85rem' }}
                onClick={() => onCancel(booking.id)}
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
