import React from 'react';

const colorMap = {
  blue:   { from: '#3b82f6', to: '#06b6d4', shadow: 'rgba(59,130,246,0.3)' },
  violet: { from: '#8b5cf6', to: '#a855f7', shadow: 'rgba(139,92,246,0.3)' },
  green:  { from: '#10b981', to: '#34d399', shadow: 'rgba(16,185,129,0.3)' },
  orange: { from: '#f59e0b', to: '#f97316', shadow: 'rgba(245,158,11,0.3)' },
  red:    { from: '#ef4444', to: '#f43f5e', shadow: 'rgba(239,68,68,0.3)' },
};

export default function StatCard({ title, value, icon: Icon, color = 'blue', trend, trendLabel }) {
  const c = colorMap[color] || colorMap.blue;

  return (
    <div
      className="glass"
      style={{
        padding: '1.5rem',
        borderRadius: '1rem',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '1rem',
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = `0 8px 32px ${c.shadow}`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '';
      }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute',
        top: -30,
        right: -30,
        width: 100,
        height: 100,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${c.shadow} 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      {/* Icon circle */}
      <div style={{
        width: 52,
        height: 52,
        borderRadius: '0.875rem',
        background: `linear-gradient(135deg, ${c.from}, ${c.to})`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        boxShadow: `0 4px 16px ${c.shadow}`,
      }}>
        {Icon && <Icon size={24} color="#fff" />}
      </div>

      {/* Text */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '0.82rem',
          fontWeight: 500,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          marginBottom: '0.35rem',
        }}>
          {title}
        </p>
        <p style={{
          color: 'var(--text-primary)',
          fontSize: '2rem',
          fontWeight: 800,
          lineHeight: 1,
          marginBottom: trend ? '0.4rem' : 0,
        }}>
          {value}
        </p>
        {trend !== undefined && (
          <p style={{
            fontSize: '0.8rem',
            color: trend >= 0 ? 'var(--success)' : 'var(--error)',
            fontWeight: 600,
          }}>
            {trend >= 0 ? '▲' : '▼'} {Math.abs(trend)}% {trendLabel || ''}
          </p>
        )}
      </div>
    </div>
  );
}
