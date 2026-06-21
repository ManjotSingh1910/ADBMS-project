import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FaCar, FaGasPump, FaCog, FaUsers, FaIdCard, FaMapMarkerAlt, FaArrowLeft, FaCalendarAlt } from 'react-icons/fa';
import { getVehicle } from '../api/vehicles';
import { createBooking } from '../api/bookings';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

const fmt = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

export default function VehicleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState({ pickupDate: '', returnDate: '', pickupLocation: '', notes: '' });
  const [bookingError, setBookingError] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const days = booking.pickupDate && booking.returnDate
    ? Math.max(0, Math.ceil((new Date(booking.returnDate) - new Date(booking.pickupDate)) / 86400000))
    : 0;
  const totalCost = vehicle ? days * vehicle.pricePerDay : 0;

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getVehicle(id);
        setVehicle(res.data.data);
      } catch { navigate('/vehicles'); }
      finally { setLoading(false); }
    };
    load();
  }, [id]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) { navigate('/login'); return; }
    if (!booking.pickupDate || !booking.returnDate) { setBookingError('Please select pickup and return dates'); return; }
    if (days <= 0) { setBookingError('Return date must be after pickup date'); return; }
    setBookingLoading(true); setBookingError('');
    try {
      const res = await createBooking({ vehicleId: Number(id), pickupDate: booking.pickupDate, returnDate: booking.returnDate, pickupLocation: booking.pickupLocation, notes: booking.notes });
      navigate(`/payment/${res.data.data.id}`);
    } catch (err) {
      setBookingError(err.response?.data?.message || 'Booking failed. Try again.');
    } finally { setBookingLoading(false); }
  };

  if (loading) return <LoadingSpinner fullPage />;
  if (!vehicle) return null;

  const statusColors = { AVAILABLE: 'var(--success)', RENTED: 'var(--error)', MAINTENANCE: 'var(--warning)' };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', paddingTop: 80 }}>
      <div className="container" style={{ padding: '32px 16px' }}>
        <Link to="/vehicles" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--text-secondary)', textDecoration: 'none', marginBottom: 28, fontSize: '0.9rem', transition: 'color 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-blue)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
          <FaArrowLeft /> Back to Vehicles
        </Link>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: 32, alignItems: 'start' }}>
          {/* Left: Details */}
          <div>
            {/* Image */}
            <div style={{ position: 'relative', borderRadius: 20, overflow: 'hidden', marginBottom: 28, height: 380 }}>
              <img src={vehicle.imageUrl || 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800'}
                alt={`${vehicle.make} ${vehicle.model}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={e => { e.target.src = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800'; }} />
              <div style={{ position: 'absolute', top: 16, left: 16, background: 'var(--accent-gradient)', color: '#fff', padding: '6px 14px', borderRadius: 20, fontSize: '0.8rem', fontWeight: 700 }}>
                {vehicle.categoryName}
              </div>
              <div style={{ position: 'absolute', top: 16, right: 16, background: statusColors[vehicle.status] || '#666', color: '#fff', padding: '6px 14px', borderRadius: 20, fontSize: '0.8rem', fontWeight: 700 }}>
                {vehicle.status}
              </div>
            </div>

            {/* Info */}
            <div className="glass" style={{ padding: 28, borderRadius: 20, border: '1px solid var(--border)' }}>
              <h1 style={{ color: 'var(--text-primary)', fontSize: '2rem', fontWeight: 800, marginBottom: 8 }}>
                {vehicle.make} {vehicle.model}
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: 20 }}>{vehicle.year} • {vehicle.categoryName}</p>

              <div style={{ fontSize: '2.2rem', fontWeight: 900, background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 24 }}>
                {fmt(vehicle.pricePerDay)}<span style={{ fontSize: '1rem', color: 'var(--text-secondary)', WebkitTextFillColor: 'var(--text-secondary)' }}>/day</span>
              </div>

              {/* Specs grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, marginBottom: 24 }}>
                {[
                  { icon: <FaUsers />, label: 'Seats', val: `${vehicle.seats} Passengers` },
                  { icon: <FaCog />, label: 'Transmission', val: vehicle.transmission },
                  { icon: <FaGasPump />, label: 'Fuel Type', val: vehicle.fuelType },
                  { icon: <FaIdCard />, label: 'License Plate', val: vehicle.licensePlate },
                ].map(({ icon, label, val }) => (
                  <div key={label} className="glass" style={{ padding: '14px 18px', borderRadius: 12, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ color: 'var(--accent-blue)', fontSize: '1.1rem' }}>{icon}</span>
                    <div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>{label}</div>
                      <div style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.9rem' }}>{val || '—'}</div>
                    </div>
                  </div>
                ))}
              </div>

              {vehicle.description && (
                <div>
                  <h3 style={{ color: 'var(--text-primary)', marginBottom: 8, fontSize: '1rem' }}>Description</h3>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{vehicle.description}</p>
                </div>
              )}
            </div>
          </div>

          {/* Right: Booking Form */}
          <div className="glass" style={{ padding: 28, borderRadius: 20, border: '1px solid var(--border)', position: 'sticky', top: 90 }}>
            <h2 style={{ color: 'var(--text-primary)', marginBottom: 24, fontSize: '1.3rem', fontWeight: 700 }}>
              <FaCalendarAlt style={{ color: 'var(--accent-blue)', marginRight: 8 }} />
              Book This Vehicle
            </h2>

            {vehicle.status !== 'AVAILABLE' ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <p style={{ color: 'var(--error)', fontWeight: 600 }}>This vehicle is currently not available</p>
              </div>
            ) : (
              <form onSubmit={handleBook}>
                {bookingError && (
                  <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 10, padding: '12px 16px', marginBottom: 16, color: '#fca5a5', fontSize: '0.85rem' }}>
                    {bookingError}
                  </div>
                )}

                <div className="form-group">
                  <label className="form-label">Pickup Date</label>
                  <input type="date" className="form-control" min={today} value={booking.pickupDate}
                    onChange={e => setBooking(p => ({ ...p, pickupDate: e.target.value, returnDate: '' }))} required />
                </div>

                <div className="form-group">
                  <label className="form-label">Return Date</label>
                  <input type="date" className="form-control"
                    min={booking.pickupDate ? new Date(new Date(booking.pickupDate).getTime() + 86400000).toISOString().split('T')[0] : today}
                    value={booking.returnDate}
                    onChange={e => setBooking(p => ({ ...p, returnDate: e.target.value }))} required />
                </div>

                <div className="form-group">
                  <label className="form-label">Pickup Location</label>
                  <div style={{ position: 'relative' }}>
                    <FaMapMarkerAlt style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                    <input className="form-control" placeholder="e.g. Bangalore Airport" value={booking.pickupLocation}
                      onChange={e => setBooking(p => ({ ...p, pickupLocation: e.target.value }))} style={{ paddingLeft: 36 }} />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Notes <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>(optional)</span></label>
                  <textarea className="form-control" rows={2} placeholder="Any special requests..."
                    value={booking.notes} onChange={e => setBooking(p => ({ ...p, notes: e.target.value }))} style={{ resize: 'none' }} />
                </div>

                {days > 0 && (
                  <div style={{ background: 'rgba(79,142,247,0.1)', border: '1px solid rgba(79,142,247,0.3)', borderRadius: 12, padding: '16px', marginBottom: 20 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      <span>{fmt(vehicle.pricePerDay)} × {days} day{days > 1 ? 's' : ''}</span>
                      <span>{fmt(totalCost)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, color: 'var(--accent-blue)', fontSize: '1.1rem' }}>
                      <span>Total</span>
                      <span>{fmt(totalCost)}</span>
                    </div>
                  </div>
                )}

                <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={bookingLoading}>
                  {bookingLoading ? 'Processing...' : isAuthenticated ? `Book Now${days > 0 ? ` • ${fmt(totalCost)}` : ''}` : 'Login to Book'}
                </button>

                {!isAuthenticated && (
                  <p style={{ textAlign: 'center', marginTop: 12, color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    <Link to="/login" style={{ color: 'var(--accent-blue)' }}>Sign in</Link> to make a booking
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
