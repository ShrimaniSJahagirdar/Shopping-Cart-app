import React from 'react';
import { CartItem as CartItemType } from '../types';//imports cartitem from types
import { CartItem } from './CartItem';//imports cartItem component 
import '../styles/dynamic.css';
//Declares the shape of props of this Cart component 
interface CartProps {
  items: CartItemType[];//an array of cart items
  onRemove: (id: number) => void;//removes an item by id
  onQuantityChange: (id: number, quantity: number) => void;//changes quantity
  onClearCart: () => void;//clears cart
  onCheckout: () => void;//checks out
}
 
    export const Cart: React.FC<CartProps> = ({
      items,
      onRemove,
      onQuantityChange,
      onClearCart,
      onCheckout,
    }) => {
      const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="card p-4 mb-4">
        <div className="empty-state">
          <div className="empty-state-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p className="text-muted mt-2">Add items from the product list to get started</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="flex-between mb-3">
        <h2>Shopping Cart</h2>
        <span className="badge badge-primary" style={{ fontSize: '14px', padding: '8px 12px' }}>
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </span>
      </div>

      <div className="mb-4">
        
   
       {items.map(item => (
          <CartItem
            key={item.id}//to uniquely identify
            item={item}
            onRemove={onRemove}//functions passed down to the child
            onQuantityChange={onQuantityChange}
          />
        ))}
      </div>

      <div className="card p-4 mb-4" style={{ backgroundColor: '#f9f9f9' }}>
        <div className="flex-between mb-3">
          <span style={{ fontSize: '1.1rem' }}>Subtotal:</span>
          <span style={{ fontSize: '1.1rem' }}>${total.toFixed(2)}</span>
        </div>
        <div className="flex-between mb-3">
          <span style={{ fontSize: '1.1rem' }}>Tax (10%):</span>
          <span style={{ fontSize: '1.1rem' }}>${(total * 0.1).toFixed(2)}</span>
        </div>
        <div style={{ borderTop: '2px solid #ddd', paddingTop: '1rem' }} className="flex-between">
          <span style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>Total:</span>
          <span style={{ fontSize: '1.3rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>
            ${(total * 1.1).toFixed(2)}
          </span>
        </div>
      </div>

      <div className="flex-between" style={{ gap: '10px' }}>
        <button
          className="btn btn-danger"
          onClick={onClearCart}
          style={{ flex: 1 }}
        >
          Clear Cart
        </button>
        <button
          className="btn btn-success"
          onClick={onCheckout}//data passes to child class
          style={{ flex: 1, fontSize: '1.1rem', padding: '12px 20px' }}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};
