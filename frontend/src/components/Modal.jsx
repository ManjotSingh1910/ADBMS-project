import React, { useEffect, useCallback } from 'react';
import ReactDOM from 'react-dom';

const sizeWidths = {
  sm:  460,
  md:  580,
  lg:  740,
  xl:  940,
};

const modalCSS = `
@keyframes modalFadeIn {
  from { opacity: 0; transform: scale(0.94) translateY(-10px); }
  to   { opacity: 1; transform: scale(1)    translateY(0); }
}
@keyframes backdropFadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(0,0,0,0.65);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  animation: backdropFadeIn 0.2s ease;
}
.modal-dialog {
  width: 100%;
  max-height: 90vh;
  border-radius: 1.25rem;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  animation: modalFadeIn 0.25s ease;
  background: rgba(16, 20, 36, 0.96);
  border: 1px solid rgba(99,102,241,0.25);
  box-shadow: 0 25px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04);
}
.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid rgba(255,255,255,0.07);
  flex-shrink: 0;
}
.modal-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}
.modal-close-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  transition: all 0.2s;
  line-height: 1;
  padding: 0;
}
.modal-close-btn:hover {
  background: rgba(239,68,68,0.15);
  border-color: var(--error);
  color: var(--error);
}
.modal-body {
  padding: 1.5rem;
  overflow-y: auto;
  flex: 1;
}
`;

let cssInjected = false;
function injectCSS() {
  if (cssInjected) return;
  const el = document.createElement('style');
  el.textContent = modalCSS;
  document.head.appendChild(el);
  cssInjected = true;
}

export default function Modal({ isOpen, onClose, title, children, size = 'md' }) {
  injectCSS();

  const width = sizeWidths[size] || sizeWidths.md;

  const handleKey = useCallback(e => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleKey]);

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal-dialog" style={{ maxWidth: width }}>
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            ✕
          </button>
        </div>
        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}
