import React from 'react';

const sizeMap = {
  sm: { width: 24, height: 24, borderWidth: 2 },
  md: { width: 44, height: 44, borderWidth: 3 },
  lg: { width: 72, height: 72, borderWidth: 4 },
};

const styleTag = `
@keyframes driveease-spin {
  to { transform: rotate(360deg); }
}
@keyframes driveease-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
.driveease-spinner {
  border-radius: 50%;
  border-style: solid;
  border-color: rgba(255,255,255,0.1);
  border-top-color: transparent;
  border-image: none;
  animation: driveease-spin 0.75s linear infinite;
  flex-shrink: 0;
  background: conic-gradient(from 0deg, var(--accent-blue), var(--accent-violet), transparent 270deg);
  -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #fff calc(100% - 3px));
  mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #fff calc(100% - 3px));
}
.driveease-spinner-simple {
  border-radius: 50%;
  border-style: solid;
  border-color: rgba(255,255,255,0.1);
  animation: driveease-spin 0.75s linear infinite;
  flex-shrink: 0;
}
`;

let injected = false;
function injectStyles() {
  if (injected) return;
  const el = document.createElement('style');
  el.textContent = styleTag;
  document.head.appendChild(el);
  injected = true;
}

export default function LoadingSpinner({ fullPage = false, size = 'md', message = '' }) {
  injectStyles();

  const { width, height, borderWidth } = sizeMap[size] || sizeMap.md;

  const spinnerStyle = {
    width,
    height,
    borderWidth,
    borderStyle: 'solid',
    borderColor: 'rgba(255,255,255,0.08)',
    borderTopColor: 'var(--accent-blue)',
    borderRadius: '50%',
    animation: 'driveease-spin 0.75s linear infinite',
    flexShrink: 0,
    boxShadow: `0 0 ${width / 2}px rgba(99, 179, 237, 0.3)`,
    backgroundImage: `conic-gradient(from 0deg, var(--accent-blue) 0deg, var(--accent-violet) 180deg, transparent 270deg)`,
  };

  const spinnerEl = (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
      <div style={spinnerStyle} />
      {message && (
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', animation: 'driveease-pulse 1.5s ease infinite' }}>
          {message}
        </p>
      )}
    </div>
  );

  if (fullPage) {
    return (
      <div style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(7, 11, 20, 0.75)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
      }}>
        {spinnerEl}
      </div>
    );
  }

  return spinnerEl;
}
