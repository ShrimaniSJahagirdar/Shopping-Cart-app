import React from 'react';
import '../styles/dynamic.css';

interface HeaderProps {
  cartItemCount: number;
}

export const Header: React.FC<HeaderProps> = ({ cartItemCount }) => {
  return (
    <header style={{
      backgroundColor: 'var(--dark-color)',
      color: 'white',
      padding: '1.5rem 0',
      marginBottom: '2rem',
      boxShadow: 'var(--box-shadow)'
    }}>
      <div className="container flex-between">
        <div>
          <h1 style={{ fontSize: '1.8rem', margin: 0 }}>🛒 Shopping Cart</h1>
          <p style={{ margin: '0.5rem 0 0 0', opacity: 0.8, fontSize: '0.9rem' }}>
            Your favorite online store
          </p>
        </div>
        <div style={{
          backgroundColor: 'var(--primary-color)',
          padding: '10px 15px',
          borderRadius: 'var(--border-radius)',
          fontSize: '1.1rem',
          fontWeight: 'bold'
        }}>
          {cartItemCount} {cartItemCount === 1 ? 'item' : 'items'}
        </div>
      </div>
    </header>
  );
};
