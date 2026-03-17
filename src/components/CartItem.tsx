import React from 'react';
import { CartItem as CartItemType } from '../types';
import '../styles/dynamic.css';
//list of items that cartItem works on
interface CartItemProps {
  item: CartItemType;//product you want to show in the cart.
  onRemove: (id: number) => void;//function passed from parent
  onQuantityChange: (id: number, quantity: number) => void;
}
//defines the fC of cartitem and destructing props
export const CartItem: React.FC<CartItemProps> = ({ item, onRemove, onQuantityChange }) => {
  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const quantity = parseInt(e.target.value, 10);
    if (quantity > 0) {
      onQuantityChange(item.id, quantity);
    }
  };

  return (
    <div className="card p-3 mb-2" style={{ borderLeft: '4px solid var(--primary-color)' }}>
      <div className="flex-between">
        <div style={{ flex: 1 }}>
          <h4 className="mb-1">{item.name}</h4>
          <p className="text-muted mb-2">${item.price.toFixed(2)} each</p>
          <div className="flex" style={{ gap: '10px', alignItems: 'center' }}>
            <label htmlFor={`qty-${item.id}`} style={{ fontWeight: 600 }}>
              Qty:
            </label>
            <input
              id={`qty-${item.id}`}
              type="number"
              min="1"
              value={item.quantity}
              onChange={handleQuantityChange}
              style={{ width: '60px' }}
            />
          </div>
        </div>
        <div style={{ textAlign: 'right', marginLeft: '20px' }}>
          <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--primary-color)', marginBottom: '10px' }}>
            ${(item.price * item.quantity).toFixed(2)}
          </p>
          <button
            className="btn btn-danger btn-small"
            onClick={() => onRemove(item.id)}
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};
