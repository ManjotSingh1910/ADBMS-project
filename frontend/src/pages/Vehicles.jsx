import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaFilter, FaTimes, FaSlidersH } from 'react-icons/fa';
import { getVehicles, getCategories } from '../api/vehicles';
import VehicleCard from '../components/VehicleCard';
import LoadingSpinner from '../components/LoadingSpinner';

const SkeletonCard = () => (
  <div className="glass" style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border)' }}>
    <div style={{ height: 200, background: 'linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
    <div style={{ padding: 20 }}>
      {[80, 60, 100, 50].map((w, i) => (
        <div key={i} style={{ height: 14, borderRadius: 7, background: 'rgba(255,255,255,0.06)', width: `${w}%`, marginBottom: 12, animation: 'shimmer 1.5s infinite' }} />
      ))}
    </div>
  </div>
);

export default function Vehicles() {
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', categoryId: '', minPrice: '', maxPrice: '', status: '' });
  const [sort, setSort] = useState('default');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const fetchCategories = async () => {
    try { const res = await getCategories(); setCategories(res.data.data || []); } catch {}
  };

  const fetchVehicles = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.categoryId) params.categoryId = filters.categoryId;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;
      if (filters.status) params.status = filters.status;
      const res = await getVehicles(params);
      let data = res.data.data || [];
      if (sort === 'price_asc') data = [...data].sort((a, b) => a.pricePerDay - b.pricePerDay);
      if (sort === 'price_desc') data = [...data].sort((a, b) => b.pricePerDay - a.pricePerDay);
      setVehicles(data);
    } catch { setVehicles([]); } finally { setLoading(false); }
  }, [filters, sort]);

  useEffect(() => { fetchCategories(); }, []);
  useEffect(() => {
    const t = setTimeout(() => fetchVehicles(), 400);
    return () => clearTimeout(t);
  }, [fetchVehicles]);

  const resetFilters = () => setFilters({ search: '', categoryId: '', minPrice: '', maxPrice: '', status: '' });
  const activeFiltersCount = Object.values(filters).filter(Boolean).length;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', paddingTop: 80 }}>
      {/* Header */}
      <div style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)', padding: '32px 0 24px' }}>
        <div className="container">
          <h1 className="page-header" style={{ marginBottom: 8 }}>Our Fleet</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
            Choose from our wide selection of premium vehicles
          </p>
          {/* Search bar */}
          <div style={{ position: 'relative', maxWidth: 600 }}>
            <FaSearch style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              className="form-control"
              placeholder="Search by make or model..."
              value={filters.search}
              onChange={e => setFilters(p => ({ ...p, search: e.target.value }))}
              style={{ paddingLeft: 44, paddingRight: 16, height: 50, fontSize: '1rem', borderRadius: 12 }}
            />
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 16px' }}>
        <div style={{ display: 'flex', gap: 28 }}>
          {/* Sidebar */}
          <div style={{ width: 260, flexShrink: 0 }}>
            <div className="glass" style={{ padding: 24, borderRadius: 16, border: '1px solid var(--border)', position: 'sticky', top: 90 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3 style={{ color: 'var(--text-primary)', margin: 0, fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <FaSlidersH /> Filters
                  {activeFiltersCount > 0 && (
                    <span style={{ background: 'var(--accent-blue)', color: '#fff', fontSize: '0.7rem', borderRadius: '50%', width: 18, height: 18, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      {activeFiltersCount}
                    </span>
                  )}
                </h3>
                {activeFiltersCount > 0 && (
                  <button onClick={resetFilters} style={{ background: 'none', border: 'none', color: 'var(--accent-blue)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}>
                    Reset All
                  </button>
                )}
              </div>

              {/* Category */}
              <div style={{ marginBottom: 24 }}>
                <label className="form-label" style={{ marginBottom: 10, display: 'block' }}>Category</label>
                <select className="form-control" value={filters.categoryId} onChange={e => setFilters(p => ({ ...p, categoryId: e.target.value }))}>
                  <option value="">All Categories</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>

              {/* Price Range */}
              <div style={{ marginBottom: 24 }}>
                <label className="form-label" style={{ marginBottom: 10, display: 'block' }}>Price Range (₹/day)</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input className="form-control" type="number" placeholder="Min" value={filters.minPrice}
                    onChange={e => setFilters(p => ({ ...p, minPrice: e.target.value }))} style={{ flex: 1 }} />
                  <input className="form-control" type="number" placeholder="Max" value={filters.maxPrice}
                    onChange={e => setFilters(p => ({ ...p, maxPrice: e.target.value }))} style={{ flex: 1 }} />
                </div>
              </div>

              {/* Availability */}
              <div style={{ marginBottom: 24 }}>
                <label className="form-label" style={{ marginBottom: 10, display: 'block' }}>Availability</label>
                {['', 'AVAILABLE', 'RENTED', 'MAINTENANCE'].map(s => (
                  <label key={s} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8, cursor: 'pointer', color: filters.status === s ? 'var(--accent-blue)' : 'var(--text-secondary)' }}>
                    <input type="radio" name="status" value={s} checked={filters.status === s}
                      onChange={e => setFilters(p => ({ ...p, status: e.target.value }))}
                      style={{ accentColor: 'var(--accent-blue)' }} />
                    {s || 'All'}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Main content */}
          <div style={{ flex: 1 }}>
            {/* Toolbar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.9rem' }}>
                Showing <strong style={{ color: 'var(--text-primary)' }}>{vehicles.length}</strong> vehicle{vehicles.length !== 1 ? 's' : ''}
              </p>
              <select className="form-control" value={sort} onChange={e => setSort(e.target.value)} style={{ width: 'auto', padding: '8px 14px' }}>
                <option value="default">Sort: Default</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>

            {loading ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
                {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
              </div>
            ) : vehicles.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px 20px' }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>🚗</div>
                <h3 style={{ color: 'var(--text-primary)', marginBottom: 8 }}>No vehicles found</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>Try adjusting your filters</p>
                <button className="btn btn-primary" onClick={resetFilters}>Clear Filters</button>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
                {vehicles.map(v => <VehicleCard key={v.id} vehicle={v} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
