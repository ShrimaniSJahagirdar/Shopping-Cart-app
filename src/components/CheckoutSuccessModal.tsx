import React from 'react';
import '../styles/dynamic.css';

interface CheckoutSuccessModalProps {
  isOpen: boolean;
  total: number;
  itemCount: number;
  onClose: () => void;//callback
}

export const CheckoutSuccessModal: React.FC<CheckoutSuccessModalProps> = ({
  isOpen,
  total,
  itemCount,
  onClose, 
}) => {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    }}>
      <div className="card" style={{
        padding: '2rem',
        maxWidth: '400px',
        textAlign: 'center',
        animation: 'slideUp 0.3s ease'
      }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
        <h2 className="mb-2">Order Placed Successfully!</h2>
        <p className="text-muted mb-3">Thank you for your purchase</p>
        
        <div style={{
          backgroundColor: 'var(--light-color)',
          padding: '1.5rem',
          borderRadius: 'var(--border-radius)',
          marginBottom: '1.5rem'
        }}>
          <div className="flex-between mb-2">
            <span>Items:</span>
            <span style={{ fontWeight: 'bold' }}>{itemCount}</span>
          </div>
          <div className="flex-between" style={{ borderTop: '1px solid #ddd', paddingTop: '1rem' }}>
            <span>Total:</span>
            <span style={{ fontSize: '1.3rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>
              ${total.toFixed(2)}
            </span>
          </div>
        </div>

        <button className="btn btn-primary" onClick={onClose} style={{ width: '100%' }}>
          Continue Shopping
        </button>
      </div>

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};
